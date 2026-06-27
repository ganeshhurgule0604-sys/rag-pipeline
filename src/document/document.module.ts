import { Module } from '@nestjs/common';
import { DocumentController } from './document.controller';
import { DocumentService } from './document.service';
import { PineconeModule } from 'src/pinecone/pinecone.module';
import { OpenaiModule } from 'src/openai/openai.module';

@Module({
  imports:[PineconeModule,OpenaiModule],
  controllers: [DocumentController],
  providers: [DocumentService]
})
export class DocumentModule {}
