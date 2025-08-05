
export {}; 

declare global {
  namespace Express {
    
    interface Request {
      user?: {
        id: string;
      };
      file?: Multer.File; 
    }
  }
}