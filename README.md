# Premium Wedding Invitation Website

A responsive React + Vite wedding invitation website with seven sections:

1. Cinematic intro
2. Meet the couple
3. Live countdown
4. Wedding invitation card
5. Photo gallery with lightbox
6. Venue and Google Maps directions
7. Closing invitation

Wedding Events and RSVP are intentionally not included.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Customise

Edit the `wedding` object at the top of `src/App.jsx`. Replace names, date, venue, address and image URLs. For local images, add files under `public/images/` and use paths such as `/images/bride.jpg`.

Update `mapQuery` with the exact venue name and address so the directions link opens the right place.

The music toggle is currently a visual control only; add a licensed audio file and an HTML audio element if you want background music playback.

## Build for deployment

```bash
npm run build
```

Upload the generated `dist` folder to your hosting provider, or deploy the project to Vercel/Netlify.


## Personalised wedding details
- Bride: Abinaya
- Groom: Gowtham
- Date: Wednesday, 20 January 2027
- Time currently entered as provided: 8:00 AM – 12:00 AM (please confirm whether the end time should be 12:00 PM / noon).
- Venue: VKS Mahal, Erode
- Maps: https://maps.app.goo.gl/Kofv5SQnzw1n7cR29
- Custom South Indian bride-and-groom cartoon illustration: `src/images/abinaya-gowtham-cartoon.png`
