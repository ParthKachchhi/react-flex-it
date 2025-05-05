// you have link css and js file into App.js
// import './technoit.css';
// import Technoit from './compornets/technoit';
// <Technoit />

// <--------------**********-------------->
import '/parth/reactjs/my-app/src/technoit.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMoon } from '@fortawesome/free-solid-svg-icons'
import { counter, library } from '@fortawesome/fontawesome-svg-core';
import { TiSocialFacebookCircular } from "react-icons/ti";
import { RiTwitterXFill } from "react-icons/ri";
import { CiLinkedin } from "react-icons/ci";
import { PiPhoneCall, PiPaperPlaneTiltFill, PiRocketLaunchFill, PiLightningFill, PiStarFill, PiInstagramLogo, PiYoutubeLogo, PiMapPin, PiPhoneIncoming, PiEnvelope, PiArrowRight, PiHeart, PiChatCircle, PiCaretRight } from "react-icons/pi";
import { FaCheck } from "react-icons/fa6";
import AOS from 'aos';
import 'aos/dist/aos.css';
import React, { useEffect } from 'react';
import $ from 'jquery';
import 'waypoints/lib/noframework.waypoints';
import counterUp from 'counterup2';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Accordion from 'react-bootstrap/Accordion';
import "particles.js";

AOS.init();
library.add(faMoon)
const Technoit = () => {

    window.addEventListener('scroll', function () {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ParticlesBackground
    useEffect(() => {
        window.particlesJS("particles-js", {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#ffffff" },
                shape: { type: "circle" },
                opacity: { value: 0.5 },
                size: { value: 3 },
                move: { speed: 5 },
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                },
            },
        });
    }, []);

    // counter
    useEffect(() => {
        document.querySelectorAll('.counter').forEach((el) => {
            counterUp(el, { duration: 1000, delay: 16 });
        });
    }, []);

    // slider
    var settings = {
        infinite: true,
        speed: 3500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    var settings1 = {
        arrows: false,
        infinite: true,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        speed: 4000,
        autoplaySpeed: -1000,
        cssEase: "linear",
        pauseOnHover: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    infinite: true,
                    slidesToShow: 4,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    infinite: true,
                    slidesToShow: 4,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            }
        ]
    };
    return (
        <>
            <header className="header fixed-top py-3 Inter">
                <div className="container d-flex justify-content-between align-items-center">

                    <a href="#" className="logo d-flex link-underline link-underline-opacity-0 align-items-center">
                        <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/logo.png" alt="" />
                    </a>
                    <nav className='d-none d-lg-block'>
                        <ul className="d-flex m-0 p-0 fs-18 fw-semibold gap-xl-4 gap-lg-2">
                            <li className="py-2 px-2"><a href="#" className="color-orange2 transition-0-3">Home</a></li>
                            <li className="py-2 px-2"><a href="#" className="text-white transition-0-3">Services</a></li>
                            <li className="py-2 px-2"><a href="#" className="text-white transition-0-3">Testimonials</a></li>
                            <li className="py-2 px-2"><a href="#" className="text-white transition-0-3">Team</a></li>
                            <li className="nav-item dropdown py-2 px-2 transition-0-3">
                                <a href="#" className="nav-link text-white dropdown-toggle transition-0-3" role="button">
                                    Menu
                                </a>
                                <ul className="dropdown-menu fade-effect bg-blue7 p-10 z-3
                                ">
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">About</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Blog Details</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Pricing</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">FAQs</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Portfolio</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Contact</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Terms & Conditions</a></li>
                                    <li><a className="dropdown-item text-white fs-18 fw-semibold py-2 rounded-1 transition-0-3" href="#">Privacy Policy</a></li>
                                </ul>
                            </li>
                            <li className="py-2 px-2"><a href="#" className="text-white transition-0-3">Blog</a></li>
                        </ul>
                    </nav>
                    <div className='d-flex gap-xl-3 align-content-center '>
                        <button className='dark-btn text-light rounded-circle bg-blue1 p-2 al align-content-center border border-0 my-auto'><FontAwesomeIcon className='rotate-330' icon={faMoon} size="xl" /></button>
                        <a href="#" className="btn bg-primary rounded-pill text-white px-4 fs-18 fw-normal position-relative fs-14 overflow-hidden d-none d-xl-block">
                            <span className="btn-text-one">Get Quotes</span>
                            <span className="btn-text-two">Get Quotes</span>
                        </a>
                        {/* nabar-toggler */}
                    </div>
                </div >
            </header >
            <section className='section-1 position-relative'>
                <div className='main-img'>
                    <div id="particles-js">
                        <div className='position-absolute top-0 bottom-0 start-0 end-0'>
                            <div className='container h-100 pt-80'>
                                <div className='col-12 col-lg-6 text-light d-flex align-items-center justify-content-center h-100'>
                                    <div>
                                        <div data-aos="fade-up" data-aos-duration="900" className='border border-1 border-color-1 rounded-pill bg-blue2 max-w-cont fw-medium d-flex align-items-center gap-3 px-2aaaa0 px-md-3 py-2 mb-4 aos-init aos-animate'>
                                            <div className='px-3 py-2 rounded-pill max-w-cont bg-orange1 cursor-pointer'>
                                                Hot
                                            </div>
                                            <span className='hot fs-14'>Delivering Superior Services IT Solutions</span>
                                        </div>
                                        <h2 data-aos="fade-up" data-aos-duration="800" className='fs-40 fw-bold mb-4
                                        
                                         aos-init aos-animate'>Providing The Best Services & IT Solutions</h2>
                                        <p data-aos="fade-down" data-aos-duration="800" className='fs-17 mb-5 fw-medium aos-init aos-animate'>Easily customize this template to your preferences. It's
                                            SEO-friendly and highly customizable for your unique
                                            needs</p>
                                        <div data-aos="fade-down" data-aos-duration="800" class="aos-init aos-animate">
                                            <div className='d-flex btns gap-3 gap-md-4 mb-4'>
                                                <a href="#" className="btn bg-primary rounded-pill text-white px-2 px-md-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                                    <span className="btn-text-one">Get Quotes</span>
                                                    <span className="btn-text-two">Get Quotes</span>
                                                </a><a href="#" className="btn border border-white rounded-pill text-white px-2 px-md-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                                    <span className="btn-text-one">Get Started</span>
                                                    <span className="btn-text-two">Get Started</span>
                                                </a>
                                            </div>
                                            <div className='d-flex flex-wrap gap-3'>
                                                <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-14'><TiSocialFacebookCircular className='' /></a>
                                                <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-14'><RiTwitterXFill className='' /></a>
                                                <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-14'><CiLinkedin className='' /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-2 py-120'>
                <div className='container position-relative '>
                    <div data-aos="fade-down" data-aos-duration="800" className='w-100 d-flex flex-wrap aos-init aos-animate'>
                        <div className='our-service col-12 col-lg-8 col-xl-6'>
                            <span className='color-orange1 fs-17 fw-semibold mb-2'>Our Services</span>
                            <h2 className='fs-32 color-blue1 mb-4'>Services We Offer</h2>
                            <p className='color-blue1 fs-17 mb-0'>Technox is a HTML5 template based on Sass and Bootstrap 5 with
                                modern and creative multipurpose design you can use Best services
                                & IT solutions.</p>
                        </div>
                        <div className='our-services-btn col-12 col-lg-4 col-xl-6 d-lg-flex justify-content-end align-items-end mt-3 mt-xl-0    '>
                            <a href="#" className="btn bg-primary rounded-pill text-white px-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                <span className="btn-text-one">See Service</span>
                                <span className="btn-text-two">See Service</span>
                            </a>
                        </div>
                    </div>
                    <div className='Services mt-60 w-100 d-flex flex-wrap'>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/apps.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Apps Development</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="850">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="	https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/web.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Web Development</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/digital.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Digital Marketing</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/seo.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>SEO Optimization</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="850">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/hosting.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Web Hosting</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-xl-4 px-md-2 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000">
                            <div className='s-card text-center px-40 py-32'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/security.png" alt="" />
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Data Secuity</h4>
                                <p className='color-blue1 fs-17 fw-normal'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-3 w-100 py-120 bg-blue4 '>
                <div className='container'>
                    <div className="section-3-1 w-100 text-center px-2 aos-init aos-animate" data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Our Process Flow</span>
                        <h2 className='fs-32 color-blue1 mb-4 fw-semibold'>How we help of your business Grow and successful</h2>
                    </div>
                    <div className='section-3-2 w-100 d-flex flex-wrap mt-60'>
                        <div className="process col-12 col-md-6 col-xl-4 text-center px-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                            <div className='process-flow px-3'>
                                <div className='p-icon rounded-circle bg-blue5 mx-auto d-flex align-items-center justify-content-center position-relative'>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/service.png" alt="" width={60} height={60} />
                                    <div className="p-icon-num text-white rounded-circle bg-orange2 d-flex align-items-center justify-content-center position-absolute">01</div>
                                </div>
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Choose a Service</h4>
                                <p className='color-blue1 fs-17 fw-normal'>We focus on the best practices for it solutions and services.</p>
                            </div>
                        </div>
                        <div className="process col-12 col-md-6 col-xl-4 text-center px-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="850">
                            <div className='process-flow px-3'>
                                <div className='p-icon rounded-circle bg-blue5 mx-auto d-flex align-items-center justify-content-center position-relative'>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/service.png" alt="" width={60} height={60} />
                                    <div className="p-icon-num text-white rounded-circle bg-orange2 d-flex align-items-center justify-content-center position-absolute">01</div>
                                </div>
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Request a Meeting</h4>
                                <p className='color-blue1 fs-17 fw-normal'>We focus on the best practices for it solutions and services.</p>
                            </div>
                        </div>
                        <div className="process col-12 col-md-6 col-xl-4 text-center px-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="1000">
                            <div className='process-flow px-3'>
                                <div className='p-icon rounded-circle bg-blue5 mx-auto d-flex align-items-center justify-content-center position-relative'>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/service.png" alt="" width={60} height={60} />
                                    <div className="p-icon-num text-white rounded-circle bg-orange2 d-flex align-items-center justify-content-center position-absolute">01</div>
                                </div>
                                <h4 className='color-blue1 fs-17 fw-semibold mb-3 mt-32'>Receive Custom Plan</h4>
                                <p className='color-blue1 fs-17 fw-normal'>We focus on the best practices for it solutions and services.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-4 w-100 overflow-hidden'>
                <div className="slider d-flex position-relative fs-42 py-60 text-center text-light bg-blue6 overflow-hidden">
                    <div className="slider-content fw-bold d-flex">
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>App Development</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Web Development</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>SEO Optimization</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Web Hosting</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Data Security</div>
                    </div>
                    <div className="slider-content fw-bold d-flex">
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>App Development</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Web Development </div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>SEO Optimization</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Web Hosting</div>
                        <div className="me-5 d-flex align-items-center"><div className="slider-line me-5 bg-white d-inline-block"></div>Data Security</div>
                    </div>
                </div>
            </section>
            <section className='section-5 w-100 py-120 overflow-hidden'>
                <div className="container">
                    <div className="section-5-1 W-100">
                        <div data-aos="fade-down" data-aos-duration="800" className='choose-us col-12 col-md-11 col-lg-8 col-xl-12 aos-init aos-animate'>
                            <span className='color-orange1 fs-16 fw-semibold mb-2'>Why Choose Us</span>
                            <h2 className='fs-32 color-blue1 mb-4'>We provide perfect it solutions & technology for any startups.</h2>
                            <p className='color-blue1 fs-17 mb-0 lh-sm'>Start work with Technox. Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                        </div>
                        <div className="w-100 mt-60 d-flex flex-wrap">
                            <div className="col-12 col-md-6 px-xl-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                                <div className='s-card'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/high-security.png" alt="" />
                                    <h4 className='color-blue1 fs-17 fw-bolder mb-2 mb-lg-3 mt-32'>High Security</h4>
                                    <p className='color-blue1 fs-17 fw-normal lh-sm'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 px-xl-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="850">
                                <div className='s-card'>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/team.png" alt="" />
                                    <h4 className='color-blue1 fs-17 fw-bolder mb-2 mb-lg-3 mt-32'>Skilled Team</h4>
                                    <p className='color-blue1 fs-17 fw-normal lh-sm'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 px-xl-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                                <div className='s-card'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/price.png" alt="" />
                                    <h4 className='color-blue1 fs-17 fw-bolder mb-2 mb-lg-3 mt-32'>Affordable Price</h4>
                                    <p className='color-blue1 fs-17 fw-normal lh-sm'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 px-xl-10 mt-20 aos-init aos-animate" data-aos="fade-up" data-aos-duration="850">
                                <div className='s-card'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX2/assets/images/support.png" alt="" />
                                    <h4 className='color-blue1 fs-17 fw-bolder mb-2 mb-lg-3 mt-32'>24/7 Support</h4>
                                    <p className='color-blue1 fs-17 fw-normal lh-sm'>Technox is a HTML5 template based on Sass and Bootstrap 5 with modern and creative.</p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="800" class="aos-init aos-animate">
                            <div className='get-quotes d-flex flex-wrap gap-3 gap-md-4 mb-4 mt-3 align-items-center'>
                                <div>
                                    <a href="#" className="btn bg-primary rounded-pill text-white px-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                        <span className="btn-text-one">Get Quotes</span>
                                        <span className="btn-text-two">Get Quotes</span>
                                    </a>
                                </div>
                                <div className='d-flex align-items-center gap-2 gap-md-4'>
                                    <div className='d-flex'>
                                        <div className="p-icon-2 bg-primary rounded-pill text-white fs-32 d-flex align-items-center justify-content-center"> <PiPhoneCall /></div>
                                        <div className="p-icon-2 -ml-20"><img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/chooseImg.png" alt="" style={{ width: '100%' }} /></div>
                                    </div>
                                    <a href="" className='contact fs-14 fw-semibold color-blue1'>(+44) 152-567-987</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="section-5-2 W-100 aos-init aos-animate" data-aos="zoom-in" data-aos-duration="800">
                        <img className='choose-img img-fluid object-fit-cover' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/choose_us.png" alt="" />
                    </div>
                </div>
            </section>
            <section className='section-6 Work-Project w-100 py-120 bg-blue4 overflow-hidden'>
                <div className='section-6-1 container'>
                    <div className='our-portfolio text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Our Portfolio</span>
                        <h2 className='fs-32 color-blue1 mb-4'>Work & Project</h2>
                        <p className='color-blue1 fs-17 mb-0'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                </div>
                <div className='section-6-2 tabs mt-60 '>
                    <ul data-aos="zoom-in" data-aos-duration="800" className="nav nav-pills d-flex flex-wrap justify-content-center gap-2 gap-md-3 mt-3 mb-16 aos-init aos-animate" id="tabs">
                        <li className="nav-item">
                            <a className="nav-link color-blue1 fs-16 border border-color-2 active rounded-pill px-3 px-md-4 py-2" data-bs-toggle="tab" href="#all">All</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link color-blue1 fs-16 border border-color-2 rounded-pill px-3 px-md-4 py-2" data-bs-toggle="tab" href="#branding">Branding</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link color-blue1 fs-16 border border-color-2 rounded-pill px-3 px-md-4 py-2" data-bs-toggle="tab" href="#design">Design</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link color-blue1 fs-16 border border-color-2 rounded-pill px-3 px-md-4 py-2" data-bs-toggle="tab" href="#development">Development</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link color-blue1 fs-16 border border-color-2 rounded-pill px-3 px-md-4 py-2" data-bs-toggle="tab" href="#it-solution">IT Solution</a>
                        </li>
                    </ul>
                    <div className="tab-content mt-3">
                        <div className="tab-pane fade show active" id="all">
                            <div className="row g-3">
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="700">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio1.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="850">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio2.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1000">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio3.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1150">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio4.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="700">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio5.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="850">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio6.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1000">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio7.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-12 col-md-4 col-lg-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1150">
                                    <div className='single-project position-relative z-1'>
                                        <div>
                                            <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio8.png" alt="" />
                                        </div>
                                        <div className='project-content position-absolute bottom-0 w-100 bg-white p-3 invisible opacity-0 z-2 transition-0-7'>
                                            <h4 className='fs-17 color-blue2 fw-bolder mb-xl-3'>App for Virtual Reality</h4>
                                            <span className='fs-13'>App Developmen</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="branding">
                            <div className="row g-3">
                                <div className="col-3">
                                    <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio1.png" alt="" />
                                </div>
                                <div className="col-3">
                                    <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio6.png" alt="" />
                                </div>
                                <div className="col-3">
                                    <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio7.png" alt="" />
                                </div>
                                <div className="col-3">
                                    <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/portfolio8.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="design">Design Content Here</div>
                        <div className="tab-pane fade" id="development">Development Content Here</div>
                        <div className="tab-pane fade" id="it-solution">IT Solution Content Here</div>
                    </div>
                </div>
            </section>
            <section className='section-7 counters parallax overflow-hidden'>
                <div className="container">
                    <div className="section-7-1 w-100 py-80">
                        <div className="col-12 col-lg-6 d-flex align-items-center justify-content-lg-between">
                            <div className='cnt text-white fw-bolder p-40'>
                                <h1 className='counter fs-60 text-white fw-bolder m-0'>35</h1>
                                <span className='fs-20 fw-semibold d-block lh-sm'>Years Of Experience</span>
                            </div>
                            <img className='arrow-img' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/arrow.png" alt="Arrow" />
                        </div>
                        <div className="col-12 col-lg-6 d-flex flex-wrap rounded-4 overflow-hidden">
                            <div className="cnts col-12 col-md-6 bg-black text-center fs-48 fw-bolder py-60 border-color-1 border-end border-bottom">
                                <div className="color-orange2">
                                    <span className='counter'>1160</span>+
                                </div>
                                <span className='text-white fs-14 d-block'>Happy Clients</span>
                            </div>
                            <div className="cnts col-12 col-md-6 bg-black text-center fs-48 fw-bolder py-60 border-color-1 border-bottom border-start">
                                <div className="color-orange2">
                                    <span className='counter' >1545</span>+
                                </div>
                                <span className='text-white fs-14 d-block'>Projects Completed</span>
                            </div>
                            <div className="cnts col-12 col-md-6 bg-black text-center fs-48 fw-bolder py-60 border-color-1 border-top border-end">
                                <div className="color-orange2">
                                    <span className='counter' >50</span>+
                                </div>
                                <span className='text-white fs-14 d-block'>Team Members</span>
                            </div>
                            <div className="cnts col-12 col-md-6 bg-black text-center fs-48 fw-bolder py-60 border-color-1 border-top border-start ">
                                <div className="color-orange2">
                                    <span className='counter'>25</span>+
                                </div>
                                <span className='text-white fs-14 d-block'>Awards Won</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-8 py-120'>
                <div className='container'>
                    <div className='section-8-1 text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Choose Your Plan</span>
                        <h2 className='fs-32 color-blue1 mb-4'>Choose the right plan for your business</h2>
                        <p className='color-blue1 fs-17 mb-0'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                    <div className='section-8-2 mt-60'>
                        <div className="row g-6" data-aos="fade-up" data-aos-duration="800">
                            <div className="col-12 col-md-6 col-xl-4 ">
                                <div className='pricing-section position-relative border border-color-2 rounded-4 py-4 px-3'>
                                    <div className='p-icon rounded-circle bg-blue4 d-flex align-items-center justify-content-center color-blue2 fs-48 mb-24'><PiPaperPlaneTiltFill /></div>
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-24'>Basic plan</h4>
                                    <h3 className='fs-32 fw-semibold color-blue1'>$25 <span className='fs-16 fw-normal'>/Month</span></h3>
                                    <span className='fs-16 fw-normal color-blue1'>Basic Plan feature for Per Project</span>
                                    <hr className='border border-color-3 my-32' />
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-32'>Quick look at all the feature</h4>
                                    <ul className='p-0 mb-48'>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited GB Space</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>30 Domain Names</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free SSL</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Daily Backup</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Templates</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Email</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>10 Databases</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited Email Address</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Live Support</span></li>
                                    </ul>
                                    <a href="#" class="btn w-100 d-flex d-block justify-content-center align-items-center bg-blue6 rounded-pill text-white px-4 fs-16   
                                     fw-normal overflow-hidden">Get Started</a>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 col-xl-4 " data-aos="fade-up" data-aos-duration="900">
                                <div className='pricing-section position-relative border border-color-2 rounded-4 py-4 px-3'>
                                    <div className='p-icon rounded-circle bg-blue4 d-flex align-items-center justify-content-center color-blue2 fs-48 mb-24'><PiRocketLaunchFill /></div>
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-24'>Basic plan</h4>
                                    <h3 className='fs-32 fw-semibold color-blue1'>$25 <span className='fs-16 fw-normal'>/Month</span></h3>
                                    <span className='fs-18 fw-normal color-blue1'>Basic Plan feature for Per Project</span>
                                    <hr className='border border-color-3 my-32' />
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-32'>Quick look at all the feature</h4>
                                    <ul className='p-0 mb-48'>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited GB Space</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>30 Domain Names</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free SSL</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Daily Backup</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Templates</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Email</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>10 Databases</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited Email Address</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Live Support</span></li>
                                    </ul>
                                    <a href="#" class="btn w-100 d-flex d-block justify-content-center align-items-center bg-blue6 rounded-pill text-white px-4 fs-16 fw-normal overflow-hidden">Get Started</a>
                                    <div className="popular-choices position-absolute end-0 top-20 bg-orange3 rounded text-white py-16 px-20">
                                        Popular Choice
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6 col-xl-4 " data-aos="fade-up" data-aos-duration="1000">
                                <div className='pricing-section position-relative border border-color-2 rounded-4 py-4 px-3'>
                                    <div className='p-icon rounded-circle bg-blue4 d-flex align-items-center justify-content-center color-blue2 fs-48 mb-24'><PiLightningFill /></div>
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-24'>Basic plan</h4>
                                    <h3 className='fs-32 fw-semibold color-blue1'>$25 <span className='fs-16 fw-normal'>/Month</span></h3>
                                    <span className='fs-18 fw-normal color-blue1'>Basic Plan feature for Per Project</span>
                                    <hr className='border border-color-3 my-32' />
                                    <h4 className='fs-17 color-blue1 fw-bolder mb-32'>Quick look at all the feature</h4>
                                    <ul className='p-0 mb-48'>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited GB Space</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>30 Domain Names</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free SSL</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Daily Backup</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Templates</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Free Email</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>10 Databases</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Unlimited Email Address</span></li>
                                        <li className='d-flex align-items-center gap-3 color-blue1 mb-12 fs-16'><FaCheck /><span className='fs-15'>Live Support</span></li>
                                    </ul>
                                    <a href="#" class="btn w-100 d-flex d-block justify-content-center align-items-center bg-blue6 rounded-pill text-white px-4 fs-16 fw-normal overflow-hidden">Get Started</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-9 Testimonials py-120'>
                <div className="container">
                    <div class="section-9-1 text-center aos-init aos-animate" data-aos="fade-down" data-aos-duration="800">
                        <span class="color-orange2 fs-16 fw-semibold mb-2">Testimonials</span>
                        <h2 class="fs-32 text-white mb-4">Our Client Recent Feedback</h2>
                    </div>
                    <div className='section-9-2 mt-60'>
                        <Slider {...settings}>
                            <div className='px-3'>
                                <div className='testimonials p-3  bg-white1 border border-color-1 rounded-4'>
                                    <div className='d-flex gap-32'>
                                        <div className="p-icon-3 rounded-circle overflow-hidden"><img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team8.png" alt="" /></div>
                                        <div>
                                            <h4 className='fs-16 text-white fw-bolder m-0'>Jhone Doe</h4>
                                            <span className='fs-16 text-white'>Freelancer</span>
                                            <div className='d-flex gap-1 color-orange2 mt-12'>
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                            </div>
                                        </div>
                                    </div>
                                    <p className='fs-15 text-white mt-3 '>Technox is a HTML5 template based on Sass and Bootstrap 5 with
                                        modern and creative multipurpose design you can use Best
                                        services & IT solutions.
                                    </p>
                                </div>
                            </div>
                            <div className='px-3'>
                                <div className='testimonials p-3  bg-white1 border border-color-1 rounded-4'>
                                    <div className='d-flex gap-32'>
                                        <div className="p-icon-3 rounded-circle overflow-hidden"><img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team1.png" alt="" /></div>
                                        <div>
                                            <h4 className='fs-17 text-white fw-bolder m-0'>Olivia Jon</h4>
                                            <span className='fs-16 text-white'>Digital Marketing</span>
                                            <div className='d-flex gap-1 color-orange2 mt-12'>
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                            </div>
                                        </div>
                                    </div>
                                    <p className='fs-15 text-white mt-3 '>Technox is a HTML5 template based on Sass and Bootstrap 5 with
                                        modern and creative multipurpose design you can use Best
                                        services & IT solutions.
                                    </p>
                                </div>
                            </div>
                            <div className='px-3'>
                                <div className='testimonials p-3  bg-white1 border border-color-1 rounded-4'>
                                    <div className='d-flex gap-32'>
                                        <div className="p-icon-3 rounded-circle overflow-hidden"><img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team7.png" alt="" /></div>
                                        <div>
                                            <h4 className='fs-17 text-white fw-bolder m-0'>Russel Doe</h4>
                                            <span className='fs-16 text-white'>Web Designer</span>
                                            <div className='d-flex gap-1 color-orange2 mt-12'>
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                            </div>
                                        </div>
                                    </div>
                                    <p className='fs-15 text-white mt-3 '>Technox is a HTML5 template based on Sass and Bootstrap 5 with
                                        modern and creative multipurpose design you can use Best
                                        services & IT solutions.
                                    </p>
                                </div>
                            </div>
                            <div className='px-3'>
                                <div className='testimonials p-3  bg-white1 border border-color-1 rounded-4'>
                                    <div className='d-flex gap-32'>
                                        <div className="p-icon-3 rounded-circle overflow-hidden"><img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team3.png" alt="" /></div>
                                        <div>
                                            <h4 className='fs-17 text-white fw-bolder m-0'>James Jon</h4>
                                            <span className='fs-16 text-white'>Store Owner</span>
                                            <div className='d-flex gap-1 color-orange2 mt-12'>
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                                <PiStarFill />
                                            </div>
                                        </div>
                                    </div>
                                    <p className='fs-15 text-white mt-3 '>Technox is a HTML5 template based on Sass and Bootstrap 5 with
                                        modern and creative multipurpose design you can use Best
                                        services & IT solutions.
                                    </p>
                                </div>
                            </div>
                        </Slider>
                    </div>
                </div>
            </section>
            <section className='section-10 py-120 overflow-hidden bg-blue4'>
                <div className="section-10-1 container">
                    <div className='our-team text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Our Team</span>
                        <h2 className='fs-32 color-blue1 mb-4'>Meet the Masterminds</h2>
                        <p className='color-blue1 fs-17 mb-0 lh-sm'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                </div>
                <div className="section-10-2 team-content mt-60">
                    <div className="tab-pane fade show active" id="all">
                        <div className="row g-1">
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="700">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team1.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>MANNY DANIEL</h4>
                                            <span className='fb-tw fs-12'>FB - TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="850">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team2.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>Aradhya</h4>
                                            <span className='fb-tw fs-12'>FB - TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1000">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team3.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>Jhone Doe</h4>
                                            <span className='fb-tw fs-12'>FB - TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1150">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team4.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>Store Owner</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>Keena Lara</h4>
                                            <span className='fb-tw fs-12'>FB - TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="700">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team5.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DESIGNER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>John Rose</h4>
                                            <span className='fb-tw fs-12'>FB - TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="850">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team6.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>Afa Rose</h4>
                                            <span className='fb-tw fs-12'>FB -TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1000">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team7.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>Keena Lara</h4>
                                            <span className='fb-tw fs-12'>FB- TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-12 col-md-4 col-xl-3 aos-init aos-animate' data-aos="fade-up" data-aos-duration="1150">
                                <div className='single-team position-relative z-1 h-100'>
                                    <div>
                                        <img className='img-fluid' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team3.png" alt="" />
                                    </div>
                                    <div className='team-content position-absolute bottom-0 p-20 w-100 h-100 bg-blue9 invisible opacity-0 z-2 transition-0-7'>
                                        <div className='position-absolute bottom-0 pb-5'>
                                            <span className='color-orange2 fs-17 fw-semibold mb-3'>DEVELOPER</span>
                                            <h4 className='color-blue1 fs-17 fw-bolder'>MANNY DANIEL</h4>
                                            <span className='fb-tw fs-12'>FB- TW- IN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-11 py-120 overflow-hidden'>
                <div className="container">
                    <div className='section-11-1 text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>FAQ's</span>
                        <h2 className='fs-32 color-blue1 mb-4'>Frequently Asked Questions</h2>
                        <p className='color-blue1 fs-17 mb-0'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                    <div className="section-11-2 row mt-40">
                        <div className="accordions col-12 col-lg-6">
                            <Accordion>
                                <Accordion.Item eventKey="0" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can you provide of all IT Managenment services?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="1" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can I change plans later on?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="2" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can I try before I buy?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="3" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Will I Receive Future Updates?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>
                        </div>
                        <div className="accordions col-12 col-lg-6">
                            <Accordion>
                                <Accordion.Item eventKey="0" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can you provide of all IT Managenment services?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="1" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can I change plans later on?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="2" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Can I try before I buy?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item eventKey="3" className='mb-2 mb-md-4 border border-color-2' data-aos="fade-up">
                                    <Accordion.Header>
                                        <div className='accordion-heading d-flex justify-content-between'>
                                            <div className='d-flex gap-2 align-items-center'>
                                                <div className='p-icon-5 rounded-circle bg-blue7 d-flex justify-content-center align-items-center'>
                                                    <PiArrowRight className='fs-17 text-white' />
                                                </div>
                                                <p className='m-0 fs-16 color-blue2 fw-bold'>Will I Receive Future Updates?</p>
                                            </div>
                                        </div>
                                    </Accordion.Header>
                                    <Accordion.Body className='accordion-body fs-15 color-blue1 p-3'>
                                        This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-12 parallax overflow-hidden py-120'>
                <div className="row">
                    <div className="col-xl-6"></div>
                    <div className="col-12 col-xl-6 px-4">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>We Carry More Than Just Good Coding Skills</span>
                        <h2 className='fs-32 text-white mb-4'>Let's Discuss your Projects</h2>
                        <p className='text-white fs-17 mb-0 lh-sm'>We pride ourselves with our ability to perform and deliver results. Use the form below to discuss your project needs with our team, we will get back asap.
                        </p>
                        <div data-aos="fade-up" data-aos-duration="800" class="aos-init aos-animate">
                            <div className='get-quotes d-flex flex-wrap gap-3 gap-md-4 mb-4 mt-4 align-items-center'>
                                <div>
                                    <a href="#" className="btn bg-primary rounded-pill text-white px-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                        <span className="btn-text-one">Get Quotes</span>
                                        <span className="btn-text-two">Get Quotes</span>
                                    </a>
                                </div>
                                <div className='d-flex align-items-center gap-2 gap-md-4'>
                                    <div className='d-flex'>
                                        <div className="p-icon-2 bg-primary rounded-pill text-white fs-32 d-flex align-items-center justify-content-center"> <PiPhoneCall /></div>
                                        <div className="p-icon-2 -ml-20"><img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/chooseImg.png" alt="" style={{ width: '100%' }} /></div>
                                    </div>
                                    <a href="" className='contact fs-14 fw-semibold text-white'>(+44) 152-567-987</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-13 News-Blogs py-120'>
                <div className="container">
                    <div className='section-13-1 text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Best Of Our News & Blogs</span>
                        <h2 className='fs-32 color-blue1 mb-4 px-5l'>Our Best Solutions News & Blogs  </h2>
                        <p className='color-blue1 fs-17 mb-0'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                    <div className='section-13-2 row mt-60'>
                        <div className="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="700">
                            <div className='blog-card border rounded-2 border-color-2 overflow-hidden'>
                                <div className='single-blog position-relative z-1 overflow-hidden'>
                                    <div>
                                        <img className='w-100 blog-img transition-0-7' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/blog1.png" alt="" />
                                    </div>
                                    <div class="blog-content position-absolute bottom-0 w-100 h-100 d-flex align-items-end justify-content-start gap-3 p-20 z-2 transition-0-7 invisible opacity-0" >
                                        <div className='p-icon-6 rounded-circle overflow-hidden'>
                                            <img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team1.png" alt="" />
                                        </div>
                                        <div>
                                            <h4 class="fs-17 text-white fw-bolder m-0">Lisa Marvel</h4>
                                            <span className='color-orange2 fs-12'>09 March 2024</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='blog-details p-24'>
                                    <div className='dev-btn d-flex align-items-center gap-3 mb-3'>
                                        <button className='bg-blue7 text-white rounded-pill fs-13 border-0 py-1 px-3'>Development</button>
                                        <div className='d-flex align-items-center gap-1'>
                                            <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                            <span className='color-blue1 fs-15'>8 min read</span>
                                        </div>
                                    </div>
                                    <a className='color-blue1 fs-17 fw-semibold lh-sm transition-0-3' href="">You have a Great Business Idea?</a>
                                    <p className='color-blue1 fs-17 mt-4 lh-sm'>Start work with Technox. Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                                    <hr class="border border-color-3 my-32"></hr>
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <div className='love-chat-btn d-flex gap-3'>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'><PiHeart className='icon fs-17' /> 40</button>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'> <PiChatCircle className='icon fs-17' />36</button>
                                        </div>
                                        <a className='read-more underline-hover-effect position-relative color-blue1 fs-17 d-flex align-items-center gap-1 transition-0-3' href="">Read More <PiCaretRight className='fs-16' /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="700">
                            <div className='blog-card border rounded-2 border-color-2 overflow-hidden'>
                                <div className='single-blog position-relative z-1 overflow-hidden'>
                                    <div>
                                        <img className='w-100 blog-img transition-0-7' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/blog2.png" alt="" />
                                    </div>
                                    <div class="blog-content position-absolute bottom-0 w-100 h-100 d-flex align-items-end justify-content-start gap-3 p-20 z-2 transition-0-7 invisible opacity-0" >
                                        <div className='p-icon-6 rounded-circle overflow-hidden'>
                                            <img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team2.png" alt="" />
                                        </div>
                                        <div>
                                            <h4 class="fs-17 text-white fw-bolder m-0">Keena Lara</h4>
                                            <span className='color-orange2 fs-12'>03 March 2024</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='blog-details p-24'>
                                    <div className='dev-btn d-flex align-items-center gap-3 mb-3'>
                                        <button className='bg-blue7 text-white rounded-pill fs-13 border-0 py-1 px-3'>Marketing</button>
                                        <div className='d-flex align-items-center gap-1'>
                                            <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                            <span className='color-blue1 fs-15'>8 min read</span>
                                        </div>
                                    </div>
                                    <a className='color-blue1 fs-17 fw-semibold lh-sm transition-0-3' href="">What is digital marketing and why is important?</a>
                                    <p className='color-blue1 fs-17 mt-4 lh-sm'>Start work with Technox. Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                                    <hr class="border border-color-3 my-32"></hr>
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <div className='love-chat-btn d-flex gap-3'>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'><PiHeart className='icon fs-17' /> 40</button>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'> <PiChatCircle className='icon fs-17' />36</button>
                                        </div>
                                        <a className='read-more underline-hover-effect position-relative color-blue1 fs-17 d-flex align-items-center gap-1 transition-0-3' href="">Read More <PiCaretRight className='fs-16' /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="700">
                            <div className='blog-card border rounded-2 border-color-2 overflow-hidden'>
                                <div className='single-blog position-relative z-1 overflow-hidden'>
                                    <div>
                                        <img className='w-100 blog-img transition-0-7' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/blog3.png" alt="" />
                                    </div>
                                    <div class="blog-content position-absolute bottom-0 w-100 h-100 d-flex align-items-end justify-content-start gap-3 p-20 z-2 transition-0-7 invisible opacity-0" >
                                        <div className='p-icon-6 rounded-circle overflow-hidden'>
                                            <img className='w-100' src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/team3.png" alt="" />
                                        </div>
                                        <div>
                                            <h4 class="fs-17 text-white fw-bolder m-0">Jhone Doe</h4>
                                            <span className='color-orange2 fs-12'>19 March 2024</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='blog-details p-24'>
                                    <div className='dev-btn d-flex align-items-center gap-3 mb-3'>
                                        <button className='bg-blue7 text-white rounded-pill fs-13 border-0 py-1 px-3'>Advertisement</button>
                                        <div className='d-flex align-items-center gap-1'>
                                            <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                            <span className='color-blue1 fs-15'>8 min read</span>
                                        </div>
                                    </div>
                                    <a className='color-blue1 fs-17 fw-semibold lh-sm transition-0-3' href="">How to create add on google adwords?</a>
                                    <p className='color-blue1 fs-17 mt-4 lh-sm'>Start work with Technox. Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                                    <hr class="border border-color-3 my-32"></hr>
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <div className='love-chat-btn d-flex gap-3'>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'><PiHeart className='icon fs-17' /> 40</button>
                                            <button className='border-0 color-blue1 bg-white fs-17 d-flex align-items-center gap-1 transition-0-3'> <PiChatCircle className='icon fs-17' />36</button>
                                        </div>
                                        <a className='read-more underline-hover-effect position-relative color-blue1 fs-17 d-flex align-items-center gap-1 transition-0-3' href="">Read More <PiCaretRight className='fs-16' /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-14 py-120 overflow-hidden bg-blue4'>
                <div className="container">
                    <div className='section-14-1 text-center aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Best Of Our News & Blogs</span>
                        <h2 className='fs-32 color-blue1 mb-4 px-5l'>Our Best Solutions News & Blogs  </h2>
                        <p className='color-blue1 fs-17 mb-0 lh-sm'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                    <div className="section-14-2 row mt-40">
                        <div className="col-12 col-lg-8">
                            <form action="" className='py-40 px-32 border rounded-4 border-color-2 bg-white'>
                                <div className='d-md-flex gap-4 mb-32'>
                                    <div className='w-100 mb-4 mb-md-0'>
                                        <div htmlFor="" className='form-tag color-blue1 fs-16'>Name:</div>
                                        <input type="text" className='border rounded-2 border-color-2 fs-16 w-100 py-3 px-4' placeholder='Rachel Roth' required />
                                    </div>
                                    <div className='w-100'>
                                        <label htmlFor="" className='form-tag color-blue1 fs-16'>Email address:</label>
                                        <input type="email" className='border rounded-2 border-color-2 fs-16 w-100 py-3 px-4' placeholder='Name@ examples' required />
                                    </div>
                                </div>
                                <div className='mb-32'>
                                    <label htmlFor="" className='form-tag color-blue1 fs-16'>Subject:</label>
                                    <input type="text" className='border rounded-2 border-color-2 fs-16 w-100 py-3 px-4' placeholder='Write your Subject' required />
                                </div>
                                <div className='mb-32'>
                                    <label htmlFor="" className='form-tag color-blue1 fs-16'>Message:</label>
                                    <textarea name="" id="" className='color-blue1 border rounded-2 border-color-2 fs-16 w-100 py-3 px-4 h-135' placeholder='Rachel Roth' required></textarea>
                                </div>
                                <div class="">
                                    <a href="#" class="btn bg-blue7 rounded-pill text-white px-4 fs-16 fw-normal position-relative fs-14 overflow-hidden">
                                        <span class="btn-text-one">Send Message</span>
                                        <span class="btn-text-two">Send Message</span>
                                    </a>
                                </div>
                            </form>
                        </div>
                        <div className='col-12 col-lg-4 mt-3 mt-lg-0'>
                            <div className='contact bg-blue7 border rounded-4 text-white px-3 py-4'>
                                <div className='lh-sm mb-44'>
                                    <h4 className='fs-16 fw-bolder'>Our address info</h4>
                                    <span className='fs-16 color-blue3'>2 Embarcadero Center, San Francisco, CA 94111 USA</span>
                                </div>
                                <div className='lh-sm mb-44'>
                                    <h4 className='fs-16 fw-bolder'>Phone:</h4>
                                    <span className='fs-16 color-blue3 d-block mb-2'>+1 (800) 555-1212</span>
                                    <span className='fs-16 color-blue3 d-block'>+1 (800) 555-1212</span>
                                </div>
                                <div className='lh-sm mb-44'>
                                    <h4 className='fs-16 fw-bolder'>Email:</h4>
                                    <span className='fs-16 color-blue3 d-block mb-2'>support@domain.com</span>
                                    <span className='fs-16 color-blue3 d-block'>info@example.com</span>
                                </div>
                                <div>
                                    <h4 className='fs-16 mb-3 fw-bolder'>Our Social info</h4>
                                    <div className='d-flex flex-wrap gap-3'>
                                        <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue8 text-white transition-0-3 fs-15'><TiSocialFacebookCircular /></a>
                                        <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue8 text-white transition-0-3 fs-15'><RiTwitterXFill /></a>
                                        <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue8 text-white transition-0-3 fs-15'><CiLinkedin /></a>
                                        <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue8 text-white transition-0-3 fs-15'><PiInstagramLogo /></a>
                                        <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue8 text-white transition-0-3 fs-15'><PiYoutubeLogo /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-15 py-120 overflow-hidden'>
                <div className="container ">
                    <div className='section-15-1 text-center  aos-init aos-animate' data-aos="fade-down" data-aos-duration="800">
                        <span className='color-orange1 fs-16 fw-semibold mb-2'>Some of our dearest clients</span>
                        <h2 className='fs-32 color-blue1 mb-4 px-5l'>Our partners</h2>
                        <p className='color-blue1 fs-17 mb-0 lh-sm'>Build responsive, mobile-first projects on the web with the world's most popular front-end component library.</p>
                    </div>
                </div>
                <div className='section-15-2 mt-60' data-aos="zoom-out-up">
                    <Slider {...settings1} >
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner1.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner2.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner3.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner4.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner5.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner6.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner7.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner8.png" alt="" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className='slider2-box'>
                                <div className='partner d-flex align-items-center justify-content-center py-40 px-32 bg-blue4'>
                                    <img src="	https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/partner9.png" alt="" />
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div >
            </section >
            <footer className='overflow-hidden bg-blue6' >
                <div className="container py-120">
                    <div className="row">
                        <div className="footer-section-1 col-12 col-xl-4">
                            <div className='mb-2 mb-lg-4'>
                                <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/logo.png" alt="" />
                            </div>
                            <p className='text-white fs-17 lh-sm'>We have 14+ years experience. Helping you overcome technology
                                challenges. Join the thriving technox it solution agency.
                            </p>
                            <div class="my-40">
                                <a href="#" class="btn bg-primary rounded-pill text-white px-4 fs-18 fw-normal position-relative fs-14 overflow-hidden">
                                    <span class="btn-text-one">Request demo</span>
                                    <span class="btn-text-two">Request demo</span>
                                </a>
                            </div>
                            <div className='mb-4 mb-xl-0'>
                                <h4 className='fs-17 text-white mb-3 fw-bolder'>Our Social info</h4>
                                <div className='d-flex flex-wrap gap-3'>
                                    <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-16'><TiSocialFacebookCircular /></a>
                                    <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-16'><RiTwitterXFill  /></a>
                                    <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-16'><CiLinkedin  /></a>
                                    <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-16'><PiInstagramLogo  /></a>
                                    <a href="" className='p-icon-4 d-flex justify-content-center align-items-center rounded-circle bg-blue3 text-white transition-0-3 fs-16'><PiYoutubeLogo  /></a>
                                </div>
                            </div>
                        </div>
                        <div className="footer-section-2 col-12 col-md-6 col-xl-2 mb-4 mb-xl-0">
                            <h4 className='fs-17 text-white mb-3 fw-bolder'>Our Social info</h4>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Web Design</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>App Development</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Cloud Services</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Domain & Hosting</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Seo Optimization</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Digital Marketing</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Cyber Security</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Brand Identity</span>
                            </a>
                        </div>
                        <div className="footer-section-3 col-12 col-md-6 col-xl-2 mb-4 mb-xl-0">
                            <h4 className='fs-17 text-white mb-3 fw-bolder'>Information</h4>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>About</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Pricing</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Team</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Portfolio</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>FAQs</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Blogs</span>
                            </a>
                            <a href="" className='d-flex gap-2 mb-2'>
                                <div>
                                    <img src="https://softivuspro.com/html/Technoxit/TechnoX1/assets/images/point.png" alt="" />
                                </div>
                                <span className='fs-17 text-white fw-medium footer-tag transition-0-3'>Coming soon</span>
                            </a>
                        </div>
                        <div className="footer-section-4 col-12 col-xl-4">
                            <h4 className='fs-17 text-white mb-3 fw-bolder'>Contacts</h4>
                            <div className='d-flex align-items-center gap-2 text-white mb-4'>
                                <PiMapPin className='fs-20' />
                                <span className='fs-14'>2 Embarcadero Center, San Francisco, CA 94111 USA</span>
                            </div>
                            <div className='d-flex align-items-center gap-2 text-white mb-4'>
                                <PiPhoneIncoming className='fs-20' />
                                <a className='fs-14 text-white Contacts transition-0-3 transition-0-3 trems'>+1 (800) 555-1212</a>
                            </div>
                            <div className='d-flex align-items-center gap-2 text-white mb-4'>
                                <PiEnvelope className='fs-20' />
                                <a className='fs-14 text-white Contacts transition-0-3 transition-0-3 trems'>support@domain.com</a>
                            </div>
                            <div className='Subscribe mt-36'>
                                <h4 className='fs-20 text-white mb-3 fw-bolder'>Subscribe Now.</h4>
                                <p className='text-white fs-17 lh-sm'>Don't miss to subscribe to our new feeds, kindly fill the form below.
                                </p>
                                <div className='d-flex align-items-center gap-2 text-white border-bottom pb-4 mt-40'>
                                    <input type="text" className='border rounded-2 border-color-4 fs-16 w-100 px-2 py-12 bg-blue6' placeholder='Name@ examples' />
                                    <PiPaperPlaneTiltFill className='fs-32' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-section-5 container d-flex flex-wrap justify-content-md-between justify-content-center py-4">
                    <span className='text-white fs-14'>TechnoxIt © 2024 - Designed by Softivus</span>
                    <div className='d-flex gap-3 gap-md-4'>
                        <a className='text-white fs-14 transition-0-3 Terms-Privacy' href="">Terms & Conditions</a>
                        <span className='text-white fs-14'>|</span>
                        <a className='text-white fs-14 transition-0-3 Terms-Privacy' href="">Privacy Policy</a>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Technoit
