import { useState } from 'react'

const invitationBaseUrl = 'https://hari-rara.vercel.app/'

function capitalizeFirstLetter(value) {
  return value.charAt(0).toLocaleUpperCase('id') + value.slice(1)
}

function capitalizeWords(value) {
  return value
    .split(/\s+/)
    .map(capitalizeFirstLetter)
    .join(' ')
}

function createInvitationMessage(name, address) {
  const invitationUrl = new URL(invitationBaseUrl)
  invitationUrl.searchParams.set('to', name)
  if (address) {
    invitationUrl.searchParams.set('address', address)
  }

  return `Assalamu'alaikum Warahmatullahi Wabarakaatuh

Maha Suci Allah SWT dengan segala Kebesaran-Nya yang telah menciptakan makhluk-Nya berpasang-pasangan, melalui pesan ini kami ingin menyampaikan kabar bahagia atas pernikahan kami:

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${name}* di ${address || 'tempat'} untuk menghadiri acara Pernikahan.

Andi Saphira Azzahra
&
Hariyanto

Berikut link undangan kami, untuk info lengkap dari acara bisa kunjungi.

Link Undangan : ${invitationUrl.toString()}

Do’a restu menjadi keberkahan untuk pernikahan kami menjadi keluarga yang sakinnah mawadah warrahmah.

Kami yang berbahagia

Hari & Rara

Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu.

*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*

Wassalamualaikum Warahmatullahi Wabarakatuh

Terimakasih banyak atas perhatiannya`
}

function App() {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const trimmedName = name.trim()
  const formattedName = trimmedName ? capitalizeFirstLetter(trimmedName) : ''
  const trimmedAddress = address.trim()
  const formattedAddress = trimmedAddress
    ? capitalizeWords(trimmedAddress)
    : ''
  const invitationMessage = trimmedName
    ? createInvitationMessage(formattedName, formattedAddress)
    : ''

  async function handleSubmit(event) {
    event.preventDefault()

    if (!invitationMessage) return

    try {
      await navigator.clipboard.writeText(invitationMessage)
      setCopyStatus('Pesan undangan berhasil disalin.')
    } catch {
      setCopyStatus(
        'Tidak dapat menyalin pesan. Periksa izin clipboard browser Anda.',
      )
    }
  }

  return (
    <main className="min-h-screen bg-rose-50 px-4 py-10 text-stone-800 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-rose-700">
            Hari &amp; Rara
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Generator Link Undangan
          </h1>
          <p className="mt-3 text-stone-600">
            Masukkan nama tamu untuk membuat pesan undangan personal.
          </p>
        </header>

        <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit}>
            <label
              className="mb-2 block text-sm font-medium text-stone-700"
              htmlFor="guest-name"
            >
              Nama tamu
            </label>
            <input
              autoComplete="name"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none transition placeholder:text-stone-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
              id="guest-name"
              onChange={(event) => {
                setName(event.target.value)
                setCopyStatus('')
              }}
              placeholder="Contoh: Bapak Ahmad sekeluarga"
              required
              value={name}
            />
            <label
              className="mb-2 mt-4 block text-sm font-medium text-stone-700"
              htmlFor="guest-address"
            >
              Alamat
            </label>
            <input
              autoComplete="street-address"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none transition placeholder:text-stone-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
              id="guest-address"
              onChange={(event) => {
                setAddress(event.target.value)
                setCopyStatus('')
              }}
              placeholder="Contoh: Jl Ahmad Yani"
              value={address}
            />
            <button
              className="mt-4 w-full rounded-xl bg-rose-700 px-5 py-3 font-semibold text-white transition hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:cursor-not-allowed disabled:bg-stone-300"
              disabled={!trimmedName}
              type="submit"
            >
              Salin Pesan Undangan
            </button>
            <p aria-live="polite" className="mt-3 min-h-5 text-sm text-rose-700">
              {copyStatus}
            </p>
          </form>

          <div className="mt-5 border-t border-stone-200 pt-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
              Pratinjau pesan
            </h2>
            {invitationMessage ? (
              <pre className="max-h-[34rem] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-rose-50 p-4 font-sans text-sm leading-6 text-stone-700">
                {invitationMessage}
              </pre>
            ) : (
              <p className="rounded-xl bg-stone-50 p-4 text-sm text-stone-500">
                Pesan undangan akan tampil di sini setelah nama tamu diisi.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
