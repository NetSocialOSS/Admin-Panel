<h2 align='center'>
  <img src="https://cdn.netsocial.app/images/png/netsocial-transparent.png" height='100px' width='100px'/>
  <br> 

# Neso-Admin
A New and improved Admin Panel for NetSocial which is well open source! Side note: this admin panel is heavily based upon our existing infra if you want to use it good luck you are in for a wild ride. Here is the source code to the [API](https://github.com/NetSocialOSS/Harbinger) be sure to check it out! 

## Requirements
Make sure your Node version is above 20. Set up the .env right to get the best results.

## Getting Started

#### Yarn Install
- `yarn install`
- `yarn dev`

#### NPM Install
- Please use yarn instead to avoid issues but still, if you wanna go then sure

- `npm i`
- `npm run dev`

---

## Env Setup
- Copy `.env.example` to `.env` and set `NEXT_PUBLIC_API_URL` to the Harbinger URL.
- Add this panel's origin to `ALLOWED_ORIGINS` in Harbinger's `.env`.
- Sign in on the website first; the panel uses the same API session cookie. To run both locally use `yarn dev -p 3001`.

## Contributors
<a href="https://github.com/NetSocialOSS/Admin-Panel/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=NetSocialOSS/Admin-Panel" />
