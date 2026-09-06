// import type { TaskAction, TaskState } from '../types/TaskStateExample'

// const initialState: TaskState = {
//   tasks: [],
//   isLoading: false,
//   error: null,
// };


// function taskReducer(
//   state: TaskState,
//   action: TaskAction
// ): TaskState {
//   switch(action.type){
//     case "FETCH_START":
//       return {
//         ...state,
//         isLoading: true,
//         error: null,
//       };

//     case "FETCH_SUCCESS":
//       return {
//         ...state,
//         tasks: action.payload,
//         isLoading: false,
//         error: null,
//       };

//     case "FETCH_ERROR":
//       return {
//         ...state,
//         isLoading: false,
//         error: action.payload,
//       };

//     case "ADD_TASK":
//       return {
//         ...state,
//         tasks: [...state.tasks, action.payload],
//       };

//     case "UPDATE_TASK":
//       return {
//         ...state,
//         tasks: state.tasks.map((task) =>
//           task.id === action.payload.id
//             ? action.payload
//             : task
//         ),
//       };

//     case "REMOVE_TASK":
//       return {
//         ...state,
//         tasks: state.tasks.filter(
//           (task) => task.id !== action.payload
//         ),
//       };
//   }
// }


// // ==============================
// // CONTEXT
// // ==============================

// type TaskContextType = {
//   state: TaskState;
//   dispatch: React.Dispatch<TaskAction>;
// };

// const TaskContext = createContext<
//   TaskContextType | undefined
// >(undefined);


// // ==============================
// // PROVIDER
// // ==============================

// export function TaskProvider({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   const [state, dispatch] = useReducer(
//     taskReducer,
//     initialState
//   );

//   return (
//     <TaskContext.Provider value={{ state, dispatch }}>
//       {children}
//     </TaskContext.Provider>
//   );
// }


// // ==============================
// // CUSTOM CONTEXT HOOK
// // ==============================

// export function useTaskContext(): TaskContextType {
//   const context = useContext(TaskContext);

//   if (context === undefined) {
//     throw new Error(
//       "useTaskContext must be used within a TaskProvider"
//     );
//   }

//   return context;
// }
