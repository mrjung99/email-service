import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from './mail.service';
import { SendEmailDto } from './dto/send-email.dto';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Post('send')
  async sendMail(@Body() dto: SendEmailDto) {
    await this.mailService.sendEmail(dto);
    return { message: 'Email send successfully.' };
  }
}
