import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-linkedin-oauth2';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LinkedInStrategy extends PassportStrategy(Strategy, 'linkedin') {
  constructor(config: ConfigService, private prisma: PrismaService) {
    super({
      clientID: config.get('LINKEDIN_CLIENT_ID') ?? '',
      clientSecret: config.get('LINKEDIN_CLIENT_SECRET') ?? '',
      callbackURL: `${config.get('API_URL')}/api/v1/auth/linkedin/callback`,
      scope: ['r_emailaddress', 'r_liteprofile'],
    });
  }

  async validate(_accessToken: string, _refreshToken: string, profile: any, done: (err: any, user: any) => void) {
    const email = profile.emails?.[0]?.value;
    if (!email) return done(new Error('No email in LinkedIn profile'), null);
    const name = `${profile.name?.givenName ?? ''} ${profile.name?.familyName ?? ''}`.trim() || email;

    const user = await this.prisma.user.upsert({
      where: { email },
      update: { oauthId: profile.id },
      create: { email, name, oauthProvider: 'linkedin', oauthId: profile.id },
    });

    done(null, user);
  }
}
