//FAQ Accordion

document.querySelectorAll(".accordion-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const icon = btn.querySelector(".icon");

    item.classList.toggle("active");
    icon.textContent = item.classList.contains("active") ? "−" : "+";
  });
});


// Counter Animation

const counters = document.querySelectorAll(".counter");

const runCounter = (counter) => {
  const target = +counter.dataset.target;
  const countEl = counter.querySelector(".count");
  let count = 0;

  const increment = Math.ceil(target / 100);

  const update = () => {
    count += increment;
    if (count < target) {
      countEl.textContent = count;
      requestAnimationFrame(update);
    } else {
      countEl.textContent = target ;
    }
  };

  update();
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

counters.forEach(counter => observer.observe(counter));


// Testimonial Slider

let direction =1
function slideTestimonial(dir){
    direction = dir
    document.getElementById('testimonial-container').style.opacity=0.5;
    setTimeout(()=>{
        document.getElementById('testimonial-container').style.opacity=1;
    }, 300)
}

//Tabs

const tabs = document.querySelectorAll(".footer-tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    
  });
});
