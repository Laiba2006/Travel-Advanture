document.addEventListener("DOMContentLoaded", () => {
  fetch("navbar.html")
    .then(res => {
      if (!res.ok) {
        throw new Error("Navbar not found");
      }
      return res.text();
    })
    .then(data => {
      document.getElementById("navbar").innerHTML = data;
      
      
      window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
          document.querySelector('.navbar').classList.add('scrolled');
        } else {
          document.querySelector('.navbar').classList.remove('scrolled');
        }
      });
    })
    .catch(err => {
      console.error("Error loading navbar:", err);
      document.getElementById("navbar").innerHTML = "<div class='text-center py-3 bg-danger text-white'>Error loading navigation</div>";
    });

 
  fetch('css/data.json')
    .then(response => {
      if (!response.ok) {
        throw new Error("Data file not found");
      }
      return response.json();
    })
    .then(data => {
     
      renderDestinations(data.destinations);

      
      renderTestimonials(data.testimonials);

      
      initTestimonialSlider();

      
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100
      });
    })
    .catch(error => {
      console.error("Error loading data:", error);
    
      const fallbackData = {
        destinations: [
          {
            "title": "Swiss Alps Expedition",
            "description": "Experience the breathtaking beauty of the Swiss Alps with our guided hiking tours.",
            "duration": "7 days",
            "groupSize": "8-12 people",
            "price": "1299",
            "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
            "alt": "Swiss Alps"
          }
        ],
        testimonials: [
          {
            "name": "Sarah Johnson",
            "trip": "Swiss Alps Expedition",
            "comment": "This was the most incredible hiking experience of my life.",
            "rating": 5,
            "avatar": "https://randomuser.me/api/portraits/women/65.jpg"
          }
        ]
      };
      
      renderDestinations(fallbackData.destinations);
      renderTestimonials(fallbackData.testimonials);
      initTestimonialSlider();
      AOS.init({ duration: 1000, once: true, offset: 100 });
    });


  fetch("footer.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });

  
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(e) {
      e.preventDefault(); 

      Swal.fire({
        title: "🎉 Subscribed!",
        text: "Thank you for subscribing to our newsletter.",
        icon: "success",
        confirmButtonText: "OK"
      });

      this.reset();
    });
  }
});


function renderDestinations(destinations) {
  const container = document.getElementById("destinations-container");
  const viewAllBtn = document.getElementById("view-all-destinations");
  
  if (!container) return;
  
  let visibleItems = 3;

  function show(limit) {
    container.innerHTML = "";
    destinations.slice(0, limit).forEach(d => {
      container.innerHTML += `
        <div class="col-md-4 mb-4" data-aos="fade-up">
          <div class="card h-100 shadow">
            <img src="${d.image}" class="card-img-top" alt="${d.alt}">
            <div class="card-body">
              <h5 class="card-title">${d.title}</h5>
              <p>${d.description}</p>
              <p><b>Duration:</b> ${d.duration}</p>
              <p><b>Group Size:</b> ${d.groupSize}</p>
              <p><b>Price:</b> $${d.price}</p>
            </div>
          </div>
        </div>`;
    });
    
    
    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  }

  show(visibleItems);
  
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      show(destinations.length);
      viewAllBtn.style.display = "none";
    });
  }
}


function renderTestimonials(testimonials) {
  const track = document.getElementById("testimonial-track");
  
  if (!track) return;
  
  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-slide">
      <div class="testimonial-content">
        <img src="${t.avatar}" class="testimonial-avatar" alt="${t.name}">
        <h4 class="card-title">${t.name}</h4>
        <p class="testimonial-trip">${t.trip}</p>
        <p>"${t.comment}"</p>
        <div>${'⭐'.repeat(Math.round(t.rating))}</div>
      </div>
    </div>
  `).join("");
}


function initTestimonialSlider() {
  const track = document.getElementById("testimonial-track");
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.querySelector(".testimonial-prev");
  const nextBtn = document.querySelector(".testimonial-next");

  if (!slides.length || !track) return;
  
  let index = 0;

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % slides.length;
      update();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + slides.length) % slides.length;
      update();
    });
  }
  
 
  setInterval(() => {
    index = (index + 1) % slides.length;
    update();
  }, 5000);
}


 