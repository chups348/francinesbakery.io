<template>
  <div class="login-page bg-primary">
  <div class="text-center">
    <q-avatar
      class="q-ma-lg text-center"
      size="3xl"
      circle
      style="margin: 20px auto; width: 150px; height: 150px"
    >
      <img src="~/assets/inverse-fb-logo.png" />
    </q-avatar>
  </div>
  <div class="text-h4 text-center q-mt-sm q-mb-lg text-white">Login</div>
  <div class="text-subtitle1 text-center text-positive q-mt-sm">{{ state.status }}</div>
  <q-card elevated class="q-ma-md q-pa-md q-mt-lg">
    <q-form ref="myForm" class="q-gutter-md form" greedy @submit="login" @reset="resetFields">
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
      <q-btn label="Login" type="submit" />
      <q-btn label="Reset" type="reset" />
    </q-form>
  </q-card>
  </div>
</template>

<script>
import { reactive } from 'vue'
import { poster } from '../utils/apiutil'
import { useRouter, useRoute } from 'vue-router'

export default {
  setup() {
    const router = useRouter()
    const route = useRoute()

    let state = reactive({
      status: '',
      email: '',
      password: '',
    })

    // Validation rules
    const isRequired = (val) => {
      return !!val || 'field is required'
    }

    // This function checks if the email is in a valid format
    const isValidEmail = (val) => {
      const emailPattern =
        /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/
      return emailPattern.test(val) || 'Invalid email format'
    }

    // This login function is called when the form is submitted
    const login = async () => {
      state.status = 'Logging in...'
      let userHelper = {
        email: state.email,
        password: state.password,
      }
      try {
        let payload = await poster('user/login', userHelper)
        if (!payload.token.includes('failed')) {
          sessionStorage.setItem('user', JSON.stringify(payload))
          state.status = 'Login successful'
          router.push({ path: '/home' })
        } else {
          state.status = payload.token
        }
      } catch (error) {
        state.status = error.message
      }
    }

    // Reset fields function
    const resetFields = () => {
      state.status = ''
      state.email = ''
      state.password = ''
    }

    return { state, login, resetFields, isRequired, isValidEmail, router, route }
  },
}
</script>
<style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Allura&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Parisienne&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
  @import url(https://db.onlinewebfonts.com/c/5d900b8762046f33be68532eed5ca378?family=Mostra+N+W00+Reg+AltA);
.login-page {
  background: $primary;
  margin: -100px auto 0 auto;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.text-h4 {
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-family: 'Playfair Display', serif;
}
.q-avatar img {
  object-fit: contain;
  max-width: 100%;
  height: auto;
  border: 2px solid #fff;
}
.q-card {
  width: 100%;
  max-width: 600px;
  padding: 3rem 2rem 2rem 2rem;
  margin: 0 auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}


</style>
