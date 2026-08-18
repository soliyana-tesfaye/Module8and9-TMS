import { computed, inject } from '@angular/core';
import { LiveSyncService } from '../services/live-sync';
import {
  signalStore,
  withComputed,
  withMethods,
  withState,
  patchState,
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  updateEntity,
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';

import {
  pipe,
  concatMap,
  switchMap,
  tap,
  catchError,
  EMPTY,
} from 'rxjs';

import { EnrollmentService } from '../services/enrollment';
import { Enrollment } from '../models/enrollment.model';


export const EnrollmentStore = signalStore(
  {
    providedIn: 'root',
  },


  withState({
    isLoading: false,
    error: null as string | null,
  }),


  withEntities<Enrollment>(),


  withComputed((store) => ({

    pendingCount: computed(
      () =>
        store.entities()
          .filter(e => e.status === 'Pending')
          .length
    ),

  })),


 withMethods(
  (
    store,
    api = inject(EnrollmentService),
    sync = inject(LiveSyncService)
  ) => ({
listenForLiveUpdates: rxMethod<void>(
  pipe(

    tap(() => sync.connect()),

    switchMap(() => sync.events$),

    tap((event) => {

      patchState(
        store,
        updateEntity({
          id: event.id,
          changes: {
            status: event.status,
          },
        })
      );

    })

  )
),
      loadEnrollments: rxMethod<void>(
        pipe(

          tap(() =>
            patchState(store, {
              isLoading: true,
              error: null
            })
          ),


          concatMap(() =>
            api.getAll().pipe(

              tap((rows) =>
                patchState(
                  store,
                  setAllEntities(rows),
                  {
                    isLoading: false
                  }
                )
              ),


              catchError((err) => {

                patchState(store, {
                  isLoading: false,
                  error: err.message
                });

                return EMPTY;

              })

            )
          )

        )
      ),

createEnrollment: rxMethod<{
  studentId: number;
  studentName: string;
  courseId: number;
}>(
  pipe(
    concatMap((data) =>
      api.create(data).pipe(

        tap((created) => {

          patchState(
            store,
            setAllEntities([
              ...store.entities(),
              created
            ])
          );

        }),

        catchError((err)=>{

          patchState(store,{
            error: err.message
          });

          return EMPTY;

        })

      )
    )
  )
),

      approveEnrollment: rxMethod<string>(
        pipe(

          tap((id) => {

            patchState(
              store,
              updateEntity({
                id,
                changes: {
                  status: 'Approved'
                }
              })
            );

          }),


          concatMap((id) =>
            api.approve(id).pipe(

              catchError(() => {

                patchState(
                  store,
                  updateEntity({
                    id,
                    changes: {
                      status: 'Pending'
                    }
                  })
                );


                patchState(store, {
                  error: 'Approval failed'
                });


                return EMPTY;

              })

            )
          )

        )
      )


    })
  )

);