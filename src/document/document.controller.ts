import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { DocumentService } from './document.service';
import{FileInterceptor} from '@nestjs/platform-express'
@Controller('document')
export class DocumentController {
    constructor(private readonly documentsService:DocumentService){

    }
    @Post()
    @UseInterceptors(FileInterceptor('file',{
        dest:'./uploads',
    }))
    uploadDocument(
        @UploadedFile() file:any
    ){
        return this.documentsService.uploadFile(file.path);
    }
}
