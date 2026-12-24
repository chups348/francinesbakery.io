<template class="bg-dark">
  <div class="admin-page" style="min-height: 100vh; margin: -120px auto 0 auto; background-color: #abbecaff; ">
  <q-btn
    flat
    rounded
    dense
    icon="logout"
    label="Logout"
    class="logout-button q-ma-md"
    style="margin-top: 10rem; color: black; "
    @click="logout"
  />
  <section class="update-about-section q-pa-md q-mt-lg">
    <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Update About Us Content</div>
    <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
    <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
      <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
        <q-input
          outlined
          placeholder="About Us Text Content"
          id="aboutcontent"
          v-model="state.aboutcontent"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-input
          outlined
          placeholder="About Us Title"
          id="abouttitle"
          v-model="state.abouttitle"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
                <q-input
          outlined
          placeholder="About Us SubTitle1"
          id="aboutsubtitle1"
          v-model="state.aboutsubtitle1"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
                <q-input
          outlined
          placeholder="About Us SubTitle2"
          id="aboutsubtitle2"
          v-model="state.aboutsubtitle2"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-btn label="Update" type="submit" />
        <q-btn label="Reset" type="reset" />
      </q-form>
      <img src="~/assets/inverse-fb-logo.png" style="width: 200px; height: auto; margin: 20px auto;" />
      <q-btn label="Change" type="submit" />
    </q-card>
  </section>
  <section class="update-menu-section q-pa-md q-mt-lg">
    <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Update Menu Content</div>
    <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
    <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
      <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
        <q-input
          outlined
          placeholder="Menu Text Content"
          id="menucontent"
          v-model="state.menucontent"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-btn label="Update" type="submit" />
        <q-btn label="Reset" type="reset" />
      </q-form>
    </q-card>
  </section>
  <section class="update-testimonials-section q-pa-md q-mt-lg">
    <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Update Testimonials Content</div>
    <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
    <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
      <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
        <q-input
          outlined
          placeholder="Testimonials Text Content"
          id="testimonialscontent"
          v-model="state.testimonialscontent"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-btn label="Update" type="submit" />
        <q-btn label="Reset" type="reset" />
      </q-form>
    </q-card>
  </section>
  <section class="update-gallery-section q-pa-md q-mt-lg">
    <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Update Gallery Content</div>
    <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
    <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
      <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
        <q-input
          outlined
          placeholder="Gallery Text Content"
          id="gallerycontent"
          v-model="state.gallerycontent"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-btn label="Update" type="submit" />
        <q-btn label="Reset" type="reset" />
      </q-form>
    </q-card>
  </section>
  <section class="update-contact-section q-pa-md q-mt-lg">
    <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Update Contact Us Content</div>
    <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
    <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
      <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
        <q-input
          outlined
          placeholder="Contact Us Text Content"
          id="contactcontent"
          v-model="state.contactcontent"
          :rules="[isRequired]"
          type="textarea"
          autogrow
        />
        <q-btn label="Update" type="submit" />
        <q-btn label="Reset" type="reset" />
      </q-form>
    </q-card>
  </section>
  <section class="add-admin-section q-pa-md ">
  <div class="text-h4 text-center q-mt-lg q-mb-lg text-primary">Add Admin</div>
  <div class="text-h6 text-center text-positive text-bold q-mt-lg">{{ state.status }}</div>
  <q-card class="q-ma-md q-pa-md q-mt-lg" style="margin-top: 3rem">
    <q-form ref="myForm" class="q-gutter-md" greedy @submit="register" @reset="resetFields">
      <q-input
        outlined
        placeholder="firstname input"
        id="firstname"
        v-model="state.firstname"
        :rules="[isRequired]"
      />
      <q-input
        outlined
        placeholder="lastname input"
        id="lastname"
        v-model="state.lastname"
        :rules="[isRequired]"
      />
      <q-input
        outlined
        placeholder="email input"
        id="email"
        v-model="state.email"
        :rules="[isRequired, isValidEmail]"
      />
      <q-input
        outlined
        placeholder="password input"
        id="password"
        type="password"
        v-model="state.password"
        :rules="[isRequired]"
      />
      <q-btn label="Register" type="submit" />
      <q-btn label="Reset" type="reset" />
    </q-form>
  </q-card>
  </section>
  </div>
</template>

<script>
import { reactive, onMounted } from 'vue'
import { poster } from '../utils/apiutil'
import { useRouter } from 'vue-router'
export default {
  setup() {
    const router = useRouter()

    let state = reactive({
      status: '',
      firstname: '',
      lastname: '',
      email: '',
      password: '',
    })

    onMounted(() => {
      const user = sessionStorage.getItem('user')
      if (!user) {
        router.push({ path: '/login' })
      }
    })

    // Validation rules
    const isRequired = (val) => {
      return !!val || 'field is required'
    }

    // This function is called when the form is submitted
    const register = async () => {
      state.status = 'registering with server'
      let userHelper = {
        firstname: state.firstname,
        lastname: state.lastname,
        email: state.email,
        password: state.password,
      }
      try {
        let payload = await poster('user/register', userHelper)
        state.status = payload.token
        if (!payload.token.includes('failed')) {
          router.push({ path: '/login' }) // Navigate to login page after a successful signup
        }
      } catch (error) {
        state.status = error.message
      }
    }

    // Reset the form fields
    const resetFields = () => {
      state.firstname = ''
      state.lastname = ''
      state.email = ''
      state.password = ''
      state.status = ''
    }

    // Validate email format
    // This function checks if the email is in a valid format
    // It uses a regular expression to check the format
    const isValidEmail = (val) => {
      const emailPattern =
        /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/
      return emailPattern.test(val) || 'Invalid email format'
    }
        // This function is called when the logout button is clicked
    const logout = () => {
      state.status = 'Logging out...'

      try {
        sessionStorage.removeItem('user')
        state.status = 'Logged out successfully'
        router.push({ path: '/login' }) // Potentially implement this redirect to the login page
      } catch (error) {
        console.error(error)
      }
    }
    return {
      state,
      register,
      router,
      poster,
      logout,
      isRequired,
      resetFields,
      isValidEmail,
    }
  },
}
</script>
