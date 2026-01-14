declare module 'react-native-sqlite-storage' {
  export interface SQLiteDatabase {
    executeSql(sql: string, params?: any[]): Promise<SQLiteResultSet[]>;
    close(): Promise<void>;
  }

  export interface SQLiteResultSet {
    insertId: number;
    rowsAffected: number;
    rows: SQLiteRows;
  }

  export interface SQLiteRows {
    length: number;
    item(index: number): any;
  }

  export interface SQLiteOpenParams {
    name: string;
    location?: string;
    createFromLocation?: string;
    androidDatabaseImplementation?: number;
    androidLockWorkaround?: number;
    iosDatabaseLocation?: string;
  }

  export interface SQLiteStatic {
    DEBUG(enable: boolean): void;
    enablePromise(enable: boolean): void;
    openDatabase(params: SQLiteOpenParams): Promise<SQLiteDatabase>;
  }

  const SQLite: SQLiteStatic;
  export default SQLite;
}

