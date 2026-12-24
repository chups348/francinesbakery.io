<template>
  <div class="column flex-center">
    <section class="banner-section">
      <div class="banner-items">
        <div class="banner-welcome text-center">Welcome to</div>
        <div class="logo-container text-center">
          <img src="~/assets/inverse-fb-logo.png" alt="Alta Logo" />
          <div class="text-center banner-title">Francine's Bakery</div>
        </div>
        <div class="banner-subtitle text-center">Savory Pies, Pizza, & Wine</div>
      </div>
    </section>
    <section class="about-us-section q-pa-md q-mt-lg q-mb-lg">
      <div class="text-center text-h3 q-mb-md">About Us</div>
      <div class="about-us-items">
        <div class="about-us-item">
          <img v-if="state.imageData" :src="state.imageData.url" alt="About Us Image" />
        </div>
        <div class="about-us-item about-us-text-items text-center">
          <div class="sub-title our-story">Our Story</div>
          <div class="text-h4">Your Experience</div>
          <div class="seperator"></div>
          <div class="text-body about-us-description">{{ state.aboutSection.description }}</div>
          <q-btn flat label="Read More" class="gallery-btn q-mt-md" to="/about" />
        </div>
        <div class="about-us-item p-0">
          <img src="img/wine-2.png" alt="Wine Selection" />
        </div>
      </div>
    </section>
    <section class="menu-section q-pa-md q-mt-lg bg-primary text-white">
      <div class="menu-section-items row flex-start">
        <div class="menu-section-item menu-section-text-items">
          <div class="sub-title q-mb-md">Our Menu</div>
          <div class="text-h3 q-mb-lg">Specialties</div>
          <div class="menu-items q-mt-lg">
            <div class="menu-item">
              <div class="text-h6">Freshly Baked Bread</div>
              <div class="text-body">
                Savor the aroma and taste of our artisanal breads, baked fresh daily.
              </div>
            </div>
            <div class="menu-item q-mt-md">
              <div class="text-h6">Decadent Pastries</div>
              <div class="text-body">
                Indulge in our selection of pastries, crafted with the finest ingredients.
              </div>
            </div>
            <div class="menu-item q-mt-md">
              <div class="text-h6">Gourmet Sandwiches</div>
              <div class="text-body">
                Enjoy our gourmet sandwiches made with fresh, local ingredients.
              </div>
            </div>
            <div class="menu-item q-mt-md">
              <div class="text-h6">Gourmet Sandwiches</div>
              <div class="text-body">
                Enjoy our gourmet sandwiches made with fresh, local ingredients.
              </div>
            </div>
            <div class="menu-item q-mt-md">
              <div class="text-h6">Gourmet Sandwiches</div>
              <div class="text-body">
                Enjoy our gourmet sandwiches made with fresh, local ingredients.
              </div>
            </div>
          </div>
          <q-btn flat label="View Full Menu" class="q-mt-lg menu-btn" to="/menu" />
        </div>

        <div class="menu-section-item menu-secion-image-item">
          <img src="img/baker-2.png" alt="Pizza 1" />
        </div>
      </div>
    </section>
    <section class="testimonials-section text-white q-pa-md q-mt-lg">
      <div class="testimonials-items row flex-center">
        <div class="testimonial-item">
          <div class="text-h1 text-center q-mb-md">"</div>
          <div class="testiomonial-text-items">
            <div class="testimonial-text-item q-mb-lg text-center">
              <div class="testimonial-text">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit officia odio
                voluptatibus id iure! Ullam quasi corrupti commodi mollitia sed architecto
                recusandae veniam facere aut officia, velit, placeat soluta pariatur!
              </div>
              <div class="testimonial-author">Jane Doe</div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="gallery-section q-pa-md q-mt-lg">
      <div class="text-center text-h3 gallery-title q-mt-lg q-mb-md">Gallery</div>
      <div class="gallery-items row flex-start">
        <div class="gallery-item column flex-center q-mx-sm">
          <img src="img/pizza-2.png" alt="Gallery Image 2" style="height: 100%; width: 100%" />
        </div>
        <div class="gallery-item gallery-text-items q-mx-sm q-pt-lg">
          <div class="sub-title gallery-sub-title q-px-md">Discover Our Bakery</div>
          <div class="text-h4 q-mt-lg">A Feast for the Eyes</div>
          <div class="seperator"></div>
          <div class="text-body gallery-text q-mb-lg">
            Explore our gallery to see the delightful creations and cozy ambiance that make
            Francine's Bakery a beloved spot in the community.
          </div>

          <q-btn flat label="View Gallery" class="q-mt-lg gallery-btn" to="/gallery" />
          <img src="img/bread-3.png" class="gallery-image" alt="Gallery Image 1" />
        </div>
      </div>
    </section>
    <section class="contact-section q-pa-md q-mt-lg bg-primary text-white">
      <div class="contact-grid">
        <div class="contact-col">
          <div class="contact-item">
            <div class="contact-label">Address</div>
            <div class="contact-value">123 Bakery Lane, Sweet City, SC 12345</div>
          </div>
          <div class="contact-item">
            <div class="contact-label">Phone</div>
            <div class="contact-value"><a href="tel:+1234567890">(123) 456-7890</a></div>
          </div>
          <div class="contact-item">
            <div class="contact-label">Email</div>
            <div class="contact-value">
              <a href="mailto:francine@example.com">francine@example.com</a>
            </div>
          </div>
        </div>
        <div class="contact-col">
          <img src="img/logo-1.png" alt="Francine's Bakery Logo" />
        </div>
        <div class="contact-col">
          <div class="contact-item">
            <div class="contact-label">Open Hours</div>
            <div class="contact-value">
              Mon-Fri: 7am - 7pm<br />
              Sat-Sun: 8am - 5pm
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-label q-mt-lg">Follow Us</div>
            <div class="contact-value">
              <a href="#" class="social-link">Facebook</a> |
              <a href="#" class="social-link">Instagram</a> |
              <a href="#" class="social-link">Twitter</a>
            </div>
          </div>
        </div>
        <q-btn flat label="Admin" class="admin-button" to="/admin" />
      </div>
    </section>
  </div>
</template>
<script>
import { reactive, onMounted } from 'vue'
import { fetcher, imageFetcher } from '../utils/apiutil'
export default {
  setup() {
    let state = reactive({
      status: '',
      sections: [],
      aboutSection: {},
      aboutImages: [],
      imageData: null,
    })

    const getSectionByName = async (name) => {
      try {
        let payload = await fetcher(`section/title/${name}`)
        console.log('Fetched section:', payload)
        state.aboutSection = payload
        return payload
      } catch (error) {
        console.error(`Error fetching section with name ${name}:`, error)
        return null
      }
    }

    /*     const getImagesBySectionName = async (name) => {
      try {
        let payload = await fetcher(`image/${name}`)
        console.log('Fetched images for section:', payload)
        return payload
      } catch (error) {
        console.error(`Error fetching images for section ${name}:`, error)
        return []
      }
    } */

    const getImageById = async (id) => {
      try {
        let payload = await imageFetcher(`image/image/${id}`)
        console.log('Fetched image by ID:', payload)
        return payload
      } catch (error) {
        console.error(`Error fetching image with ID ${id}:`, error)
        return null
      }
    }
    onMounted(async () => {
      await getSectionByName('About Us')

      state.imageData = await getImageById(1)

      //getAllSections()
    })
    // state.aboutImages = await getImagesBySectionName('About Us')

    return { state, getSectionByName }
  },
}
</script>

<style lang="css" scoped>
@import url('https://fonts.googleapis.com/css2?family=Allura&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Parisienne&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
@import url(https://db.onlinewebfonts.com/c/5d900b8762046f33be68532eed5ca378?family=Mostra+N+W00+Reg+AltA);
.text-h1 {
  font-weight: 300;
  font-size: 120px;
  letter-spacing: 1.5px;
  font-family: 'Parisienne', cursive;
  color: #c6a664;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}
.text-h4 {
  font-weight: 400;
  font-size: 2rem;
  letter-spacing: 1.2px;
  font-family: 'Lato', sans-serif;
}
.text-h3 {
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-family: 'Playfair Display', serif;
}
.text-h6 {
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Lato', sans-serif;
}
.text-body {
  font-size: 1rem;
  line-height: 1.6;
  font-family: 'Lato', sans-serif;
}
.sub-title {
  font-size: 1.55rem;
  font-weight: 500;
  font-family: 'Parisienne', cursive;
  letter-spacing: 1.2px;
  color: #c6a664;
}
.admin-button {
  border: 1px solid white;
  color: white;
  font-weight: 400;
  letter-spacing: 1.2px;
  height: 30px;
  text-align: right;
}

.banner-section {
  margin-top: -80px;
  width: 100%;
  padding-top: 80px;
  height: 100vh;
  background: url('~assets/banner1.jpg') center/cover no-repeat;
  display: flex;
  align-items: flex-start;
  color: white;
}
.banner-items {
  width: 100%;
  padding: 20px;
  margin-top: 10rem;
}
.banner-title {
  font-size: 6em;
  font-weight: 500;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  letter-spacing: 2px;
  text-align: center;

  font-family: 'Mostra N W00 Reg AltA';
}
.banner-subtitle {
  font-size: 1.8em;
  font-weight: 300;
  text-align: center;
  margin-top: -1rem;
  letter-spacing: 1.5px;
  font-family: 'Lato', sans-serif;
}
.banner-welcome {
  font-size: 2em;
  font-weight: 300;
  text-align: center;
  letter-spacing: 1.5px;
  font-family: 'Parisienne', cursive;
}
.banner-section img {
  max-width: 150px;
  height: auto;
}
.about-us-section {
  margin: 6rem auto;
  padding: 0;
  width: 100%;
}
.about-us-items {
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
  max-width: 2000px;
  margin: 2rem auto 0 auto;
}
.about-us-item {
  flex: 1 1 30%;
  max-width: 350px;
  min-width: 200px;
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
}
.about-us-item img {
  width: 100%;
  height: 100%;
}
.about-us-text-items {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: 7.5rem 2rem;
  max-width: 800px;
}
.seperator {
  width: 60px;
  height: 3px;
  background-color: #e7c77a;
  margin: 1.5rem 0;
}

.about-us-description {
  font-size: 1.1em;
  line-height: 1.6;
  margin: 3rem auto;
}

.menu-section {
  width: 100%;
  margin: 0 auto;
  padding: 0;
}
.menu-section-items {
  width: 100%;
  margin: 0;
  gap: 2rem;
  padding: 0;
  justify-content: space-between;
  flex-wrap: wrap;
}
.menu-section-item {
  padding: 0;
  display: flex;
  flex-direction: column;
}
.menu-section-item img {
  width: 100%;
  height: 100%;
}
.menu-section-text-items {
  padding: 2rem;
  margin: 4rem;
  flex: 1 1 20%;
}
.menu-section-image-item {
  flex: 1 1 45%;
  min-width: 300px;
}
.menu-btn {
  border: 1px solid white;
  color: white;
  font-weight: 400;
  letter-spacing: 1.2px;
  padding: 0.5rem 1rem;
  text-align: center;
  margin: 2rem auto;
}
.testimonials-section {
  margin: 0 auto;
  padding: 3rem 0;
  width: 100%;
  background: #122e34;
}
.testimonials-items {
  width: 100%;
  margin: 0;
  gap: 2rem;
  padding: 0;
  justify-content: center;
  flex-wrap: wrap;
}
.testimonial-item {
  padding: 2rem;
  max-width: 800px;
}
.testimonial-text {
  font-size: 1.4em;
  line-height: 1.6;
  margin: 1rem auto;
  font-family: 'Parisienne', cursive;
}
.testimonial-author {
  font-size: 1.4em;
  font-weight: 300;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  margin-top: 0.5rem;
  text-align: right;
  color: #c6a664;
}
.gallery-section {
  margin: 0 auto;
  padding: 6rem 0;
  width: 100%;
}
.gallery-title {
  margin: 0 auto 2rem auto;
}
.gallery-sub-title {
  margin-top: 2.5rem;
  padding-right: 2rem;
}

.gallery-text {
  max-width: 400px;
  margin: 2rem auto 2rem auto;
  text-align: right;
}
.gallery-items {
  width: 100%;
  margin: 0;
  padding: 0;
  justify-content: center;

  flex-wrap: wrap;
}
.gallery-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  background-color: #f5f5f5;
  flex: 1 1 30%;
}
.gallery-text-items {
  max-width: 600px;
}

.gallery-image {
  width: 600px;
  height: auto;
}
.gallery-btn {
  border: 1px solid #122e34;
  color: #122e34;
  font-weight: 400;
  letter-spacing: 1.2px;
  padding: 0.5rem 1rem;
  text-align: right;
  margin: 2rem auto 3rem auto;
}

.contact-section {
  margin: 0 auto;
  width: 100%;
  padding: 2rem;
}
.contact-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 2rem;
  max-width: 1100px;
  margin: 3rem auto;
  text-align: center;
}
.contact-col {
  flex: 1 1 200px;
  min-width: 200px;
}
.contact-section img {
  max-width: 110px;
  height: auto;
  margin-top: 1rem;
}
.contact-item {
  margin-bottom: 0.5rem;
}
.contact-label {
  font-weight: 600;
  margin-bottom: 0.1rem;
}
.contact-value a {
  color: white;
  text-decoration: none;
}
.contact-value a:hover {
  text-decoration: underline;
}
.social-link {
  color: white;
  text-decoration: none;
}
.social-link:hover {
  text-decoration: underline;
}
</style>
