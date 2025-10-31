import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import User from './models/User.js';

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      const providerId = `google:${profile.id}`;
      let user = await User.findOne({ providerId });
      if (!user) {
        user = await User.create({
          provider: 'google',
          providerId,
          displayName: profile.displayName,
          email
        });
      }
      return done(null, user);
    } catch (e) {
      return done(e);
    }
  }));
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback',
    scope: ['user:email']
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      const providerId = `github:${profile.id}`;
      let user = await User.findOne({ providerId });
      if (!user) {
        user = await User.create({
          provider: 'github',
          providerId,
          displayName: profile.displayName || profile.username,
          email
        });
      }
      return done(null, user);
    } catch (e) {
      return done(e);
    }
  }));
}

if (process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET) {
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: '/auth/facebook/callback',
    profileFields: ['id', 'displayName', 'emails']
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      const providerId = `facebook:${profile.id}`;
      let user = await User.findOne({ providerId });
      if (!user) {
        user = await User.create({
          provider: 'facebook',
          providerId,
          displayName: profile.displayName,
          email
        });
      }
      return done(null, user);
    } catch (e) {
      return done(e);
    }
  }));
}


