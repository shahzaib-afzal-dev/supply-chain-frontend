import { RootState } from '../../index'

export const selectSearchResults = (state: RootState) => 
  state.connection.results
export const selectSearchLoading = (state: RootState) => 
  state.connection.loading
export const selectSearchError = (state: RootState) => 
  state.connection.error
export const selectSearchCount = (state: RootState) => 
  state.connection.count
export const selectCreatingConnection = (state: RootState) => 
  state.connection.creatingConnection;
export const selectCreateConnectionError = (state: RootState) => 
  state.connection.createConnectionError;
export const selectConnections = (state: RootState) => 
  state.connection.connections;
export const selectConnectionsLoading = (state: RootState) => 
  state.connection.connectionsLoading;
export const selectConnectionsError = (state: RootState) => 
  state.connection.connectionsError;
export const selectPagination = (state: RootState) => 
  state.connection.pagination;
export const selectDeletingConnection = (state: RootState) => 
  state.connection.deletingConnection;
export const selectDeleteConnectionError = (state: RootState) => 
  state.connection.deleteConnectionError;