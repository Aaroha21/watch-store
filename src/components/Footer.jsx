export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-sm mt-10 py-8 px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h4 className="font-bold text-white mb-2">Get to Know Us</h4>
          <p>About Us</p>
          <p>Careers</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Connect</h4>
          <p>Facebook</p>
          <p>Instagram</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Help</h4>
          <p>Your Orders</p>
          <p>Returns</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Policies</h4>
          <p>Privacy Policy</p>
          <p>Terms of Use</p>
        </div>
      </div>
      <p className="text-center mt-6 text-gray-500">© 2026 WatchStore Clone — College Project</p>
    </footer>
  )
}