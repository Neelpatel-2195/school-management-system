function Contact() {
  return (
    <>
      <section className="contactpage">
        <div className="contactfirst">
          <img src="img/headrebg1.png" alt="school" />
          <div className="contactfirsttext">
            <h1>Contact Us</h1>
            <p>jika Memiliki Pertanyaan Bisa Langsung isi Form Dibawah lni</p>
          </div>
        </div>

        <div className="contactsecond">
          <div className="contactform">
            <form action="#">
              <div class="name">
                <div>
                  <label for="name">Name</label>
                  <br />
                  <br />
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Mikasa Ackerman"
                  />
                </div>

                <div>
                  <label for="email">Email</label>
                  <br />
                  <br />
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="emailkamu@gmail.com"
                  />
                </div>
              </div>
              <br />
              <br />

              <label for="tel">No Telp</label>
              <br />
              <br />
              <input type="tel" name="tel" id="tel" placeholder="+62" />
              <br />
              <br />
              <br />

              <label for="msg">Isi Pesan</label>
              <br />
              <br />
              <textarea name="mes" id="msg" placeholder="Isi Pesan"></textarea>
              <br />
              <br />
              <div class="formbtn">
                <input type="submit" value="Kirim" class="contectformbtn" />
              </div>
            </form>
          </div>
          <div className="contactmap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.258166259158!2d106.82465937475185!3d-6.360622893629393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ec1a804e8b85%3A0xd7bf80e1977cea07!2sUniversitas%20Indonesia!5e0!3m2!1sen!2sin!4v1747917896272!5m2!1sen!2sin"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
