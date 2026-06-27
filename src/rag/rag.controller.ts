import { Body, Controller, Post } from '@nestjs/common';
import { RagService } from './rag.service';

@Controller('rag')
export class RagController {
    constructor(private readonly ragService:RagService){
        
    }

    @Post('ask-question')
    askQuestion(@Body() boby: {question:string}){
        return this.ragService.askQuestion(boby.question)
    }
}
