import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler'
import { APP_GUARD } from '@nestjs/core'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { PrismaModule } from './prisma/prisma.module'
import { AuthModule } from './auth/auth.module'
import { NewsModule } from './news/news.module'
import { CoursesModule } from './courses/courses.module'
import { ActivitiesModule } from './activities/activities.module'
import { GalleryModule } from './gallery/gallery.module'
import { EventsModule } from './events/events.module'
import { HighlightsModule } from './highlights/highlights.module'
import { HomeModule } from './home/home.module'
import { DonationsModule } from './donations/donations.module'
import { VolunteersModule } from './volunteers/volunteers.module'
import { ContactModule } from './contact/contact.module'
import { UploadsModule } from './uploads/uploads.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    PrismaModule,
    AuthModule,
    NewsModule,
    CoursesModule,
    ActivitiesModule,
    GalleryModule,
    EventsModule,
    HighlightsModule,
    HomeModule,
    DonationsModule,
    VolunteersModule,
    ContactModule,
    UploadsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
