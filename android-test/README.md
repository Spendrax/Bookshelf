# Listening test

A tiny Android app, for testing only. It shows what an audiobook app (Audible, Libby...) tells the phone about what is
playing: the title, the position and the length. That answers one question before any of this goes into My Bookshelf:
is the position for the whole book, or only for the chapter?

It has no internet permission: nothing it reads can leave the phone, except what you copy yourself.

Build it on Ubuntu with `./build.sh` (needs the packages named in that file). It signs with a throwaway key, never with
the key of the Google Play app.
