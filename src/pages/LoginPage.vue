<template>
  <div class="login-page bg-primary">
    <img src="../assets/inverse-fb-logo.png" alt="Francine's Bakery" class="bakery-logo" />

    <q-card flat class="login-card">
      <div class="login-heading text-center">
        <h1>Welcome Back</h1>
        <p>Sign in to your account</p>
      </div>

      <q-form class="q-gutter-md" @submit="login" @reset="resetFields">
        <q-input
          outlined
          label="Email address"
          type="email"
          v-model="state.email"
          :rules="[isRequired, isValidEmail]"
          autocomplete="email"
        >
          <template v-slot:prepend>
            <q-icon name="mail_outline" />
          </template>
        </q-input>

        <q-input
          outlined
          label="Password"
          :type="state.showPassword ? 'text' : 'password'"
          v-model="state.password"
          :rules="[isRequired]"
          autocomplete="current-password"
        >
          <template v-slot:prepend>
            <q-icon name="lock_outline" />
          </template>

          <template v-slot:append>
            <q-icon
              :name="state.showPassword ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="state.showPassword = !state.showPassword"
            />
          </template>
        </q-input>

        <q-banner v-if="state.status" rounded class="bg-red-1 text-negative">
          {{ state.status }}
        </q-banner>

        <q-btn
          unelevated
          no-caps
          color="primary"
          label="Sign In"
          type="submit"
          class="full-width login-btn"
          :loading="state.loading"
        />
      </q-form>
    </q-card>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { poster } from '../utils/apiutil'
import { useRouter } from 'vue-router'

const router = useRouter()

const state = reactive({
  status: '',
  email: '',
  password: '',
  loading: false,
  showPassword: false,
})

const isRequired = (val) => {
  return !!val || 'This field is required'
}

const isValidEmail = (val) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  return emailPattern.test(val) || 'Invalid email address'
}

const login = async () => {
  if (state.loading) return

  state.loading = true
  state.status = ''

  try {
    const credentials = {
      email: state.email,
      password: state.password,
    }

    const payload = await poster('user/login', credentials)

    if (!payload?.token || payload.token.includes('failed')) {
      state.status = 'Invalid email or password'
      return
    }

    sessionStorage.setItem('user', JSON.stringify(payload))

    await router.push('/home')
  } catch (error) {
    console.log('erroor: ', error)
    state.status = 'Unable to sign in. Please try again.'
  } finally {
    state.loading = false
  }
}

const resetFields = () => {
  state.status = ''
  state.email = ''
  state.password = ''
  state.showPassword = false
}
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Lato:wght@400;500;600&display=swap');

.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  font-family: 'Lato', sans-serif;
}

.bakery-logo {
  width: 160px;
  height: 160px;
  object-fit: contain;
  margin-bottom: 30px;
}

.login-card {
  width: 100%;
  max-width: 450px;
  padding: 40px;
  border-radius: 12px;
  background-color: #fffdf9;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.12);
}

.login-heading {
  margin-bottom: 30px;
}

.login-heading h1 {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  font-weight: 500;
  line-height: 1.3;
  margin: 0 0 10px;
  color: var(--q-primary);
}

.login-heading p {
  font-size: 14px;
  color: #777;
  margin: 0;
}

.login-btn {
  height: 48px;
  font-size: 15px;
  letter-spacing: 0.5px;
  border-radius: 6px;
}

@media (max-width: 600px) {
  .login-card {
    padding: 28px 22px;
  }

  .bakery-logo {
    width: 120px;
    height: 120px;
  }
}
</style>
