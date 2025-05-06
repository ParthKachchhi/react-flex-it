import React from 'react'
import { Link } from 'react-router-dom/cjs/react-router-dom.min'
import { AiOutlineSearch, AiOutlineSun } from "react-icons/ai";
import { BiLogoFacebook, BiLogoYoutube, BiLogoInstagram } from "react-icons/bi";
import { RiTwitterXFill, RiPlayFill } from "react-icons/ri";
import { BsArrowRight, BsFillBoxSeamFill } from "react-icons/bs";
import { TbDeviceImacCode } from "react-icons/tb";
import { PiCodesandboxLogoDuotone, PiStrategy, PiMedalLight, PiGameController, PiHandCoins, PiShapesBold, PiBookmarkSimpleLight } from "react-icons/pi";
import { SiGogdotcom } from "react-icons/si";
import { VscLightbulbSparkle } from "react-icons/vsc";
import { GrUserSettings, GrMapLocation } from "react-icons/gr";
import { BsSearch } from "react-icons/bs";
import { TbMessageMinus } from "react-icons/tb";
import { IoPersonOutline, IoLocationOutline } from "react-icons/io5";
import { GiBullseye } from "react-icons/gi";
import { HiTv, HiChevronRight } from "react-icons/hi2";
import { LiaVrCardboardSolid } from "react-icons/lia";
import { TfiEmail } from "react-icons/tfi";
import { CiMobile2 } from "react-icons/ci";
import VanillaTilt from "vanilla-tilt";
import counterUp from 'counterup2';
import { useEffect, useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


const Flexit = () => {

  // header
  window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // datatilt

  const tiltRef = useRef([]);

  useEffect(() => {
    if (tiltRef.current.length) {
      VanillaTilt.init(tiltRef.current, {
      });
    }

    return () => {
      if (Array.isArray(tiltRef.current)) {
        tiltRef.current.forEach(el => {
          el?.vanillaTilt?.destroy();
        });
      }
    };
  }, []);

  // counter

  const sectionRef = useRef(null);
  const countersInitialized = useRef(false);

  useEffect(() => {
    const section = document.querySelector('.section-5');
    let triggered = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        document.querySelectorAll('.counter').forEach(el =>
          counterUp(el, { duration: 1000, delay: 16 })
        );
      }
    }, { threshold: 0.4 });

    if (section) observer.observe(section);

    return () => section && observer.unobserve(section);
  }, []);

  var settings1 = {
    arrows: false,
    infinite: true,
    slidesToShow: 6,
    swipeToSlide: true,
    cssEase: "linear",
    pauseOnHover: false,
    // responsive: [
    //   {
    //     breakpoint: 1024,
    //     settings: {
    //       infinite: true,
    //       slidesToShow: 4,
    //       slidesToScroll: 1,
    //     }
    //   },
    //   {
    //     breakpoint: 768,
    //     settings: {
    //       infinite: true,
    //       slidesToShow: 4,
    //       slidesToScroll: 1,
    //     }
    //   },
    //   {
    //     breakpoint: 480,
    //     settings: {
    //       infinite: true,
    //       slidesToShow: 2,
    //       slidesToScroll: 1,
    //     }
    //   }
    // ]

  };

  const CustomPrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          left: "-30px", // adjust as needed
          zIndex: 1,
        }}
        onClick={onClick}
      >
        <HiChevronRight style={{ transform: "rotate(180deg)", fontSize: "24px" }} />
      </div>
    );
  };

  // Custom Next Arrow
  const CustomNextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          right: "-30px", // adjust as needed
          zIndex: 1,
        }}
        onClick={onClick}
      >
        <HiChevronRight style={{ fontSize: "24px" }} />
      </div>
    );
  };

  var settings2 = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />
  }

  return (
    <>
      <div className='bg-blue-1'>
        <header className='header fixed-top jost'>
          <div className="container d-flex justify-content-between align-items-center py-4">
            <div className='logo'>
              <Link><img src="https://amincods.com/html/flex-it/assets/images/logo/logo-light.png" alt="" /></Link>
            </div>
            <div>
              <ul className='d-flex p-0 m-0'>
                <li className='px-3 menu-item position-relative'>
                  <Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Home <span>+</span></Link>
                  <ul className='sub-menu position-absolute top-100 start-0 bg-blue-2 transition-0-3'>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Services</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                  </ul>
                </li>
                <li className='px-3'><Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >About Us</Link></li>
                <li className='px-3 menu-item position-relative'>
                  <Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Services <span>+</span></Link>
                  <ul className='sub-menu position-absolute top-100 start-0 bg-blue-2 transition-0-3'>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Services</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Service Single</Link></li>
                  </ul>
                </li>
                <li className='px-3 menu-item position-relative'>
                  <Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Portfolio <span>+</span></Link>
                  <ul className='sub-menu position-absolute top-100 start-0 bg-blue-2 transition-0-3'>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Portfolio Grid</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Portfolio Slider</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Portfolio Single</Link></li>
                  </ul>
                </li>
                <li className='px-3 menu-item position-relative'>
                  <Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Blog <span>+</span></Link>
                  <ul className='sub-menu position-absolute top-100 start-0 bg-blue-2 transition-0-3'>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Blog Home 1 Colmun</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Blog Home 2 Colmun</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Blog Home 3 Colmun</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Single Post</Link></li>
                  </ul>
                </li>
                <li className='px-3 menu-item position-relative'>
                  <Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Pages <span>+</span></Link>
                  <ul className='sub-menu position-absolute top-100 start-0 bg-blue-2 transition-0-3'>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Pricing Plan</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Our Team</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>Team Member</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>FAQ</Link></li>
                    <li className='py-3'><Link className='sub-menu-link position-relative fs-16 text-white fw-medium py-3 text-decoration-none'>404 Pages</Link></li>
                  </ul>
                </li>
                <li className='px-3'><Link className='menu-link text-white text-decoration-none fs-6 fw-medium position-relative transition-0-3' >Contact Us</Link></li>
              </ul>
            </div>
            <div className='d-flex gap-3'>
              <div className="search my-auto fs-4 text-white">
                <AiOutlineSearch className='fs-24' />
              </div>
              <div className="btn-1 d-flex justify-content-center align-items-center bg-white rounded-1 fs-5"><AiOutlineSun /></div>
            </div>
          </div>
        </header>
        <section className='section-1 position-relative z-0 max-h-1280 py-100 jost overflow-hidden'>
          <div className='main-img position-absolute inset-0 z-n1 d-block transition-0-5'></div>
          <div className='dotted-bg position-absolute inset-0 opacity-0-35 z-n1'></div>
          <div class="animated-lines">
            <span class="animated-line line-1 position-absolute width-1 h-100 top-0 bg-blue-3 left-10"></span>
            <span class="animated-line line-2 position-absolute width-1 h-100 top-0 bg-blue-3 left-20"></span>
            <span class="animated-line line-3 position-absolute width-1 h-100 top-0 bg-blue-3 left-30"></span>
            <span class="animated-line line-4 position-absolute width-1 h-100 top-0 bg-blue-3 left-40"></span>
            <span class="animated-line line-5 position-absolute width-1 h-100 top-0 bg-blue-3 left-50"></span>
            <span class="animated-line line-6 position-absolute width-1 h-100 top-0 bg-blue-3 left-60"></span>
            <span class="animated-line line-7 position-absolute width-1 h-100 top-0 bg-blue-3 left-70"></span>
            <span class="animated-line line-8 position-absolute width-1 h-100 top-0 bg-blue-3 left-80"></span>
            <span class="animated-line line-9 position-absolute width-1 h-100 top-0 bg-blue-3 left-90"></span>
          </div>
          <div className="container">
            <div className="row align-items-center">
              <div className="section-1-1 col-6">
                <div className='mt-40'>
                  <div className="hero-icons mb-2">
                    <ul className='d-flex gap-4 px-0 mb-0 py-3'>
                      <li><Link><BiLogoFacebook className='icon position-relative transition-0-3 fs-24 text-white' /></Link></li>
                      <li><Link><BiLogoYoutube className='icon position-relative transition-0-3 fs-24 text-white' /></Link></li>
                      <li><Link><BiLogoInstagram className='icon position-relative transition-0-3 fs-24 text-white' /></Link></li>
                      <li><Link><RiTwitterXFill className='icon position-relative transition-0-3 fs-24 text-white' /></Link></li>
                    </ul>
                  </div>
                  <div>
                    <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">IT SOLUTION</div>
                    <h1 className='text-white fs-72 fw-900 position-relative d-inline-block mb-28'>
                      Providing Best Services & IT
                      <span className='fw-bold position-relative color-blue-1 d-inline-block'> Solutions
                        <svg xmlns="http://www.w3.org/2000/svg" class="wavey-underline position-absolute left-50 top-100" width="1104.664" height="100.188" viewBox="0 0 1104.664 100.188">  <path id="Path_208" data-name="Path 208" d="M1395.385,1568.169a21.357,21.357,0,0,0-7.563,1.667c-5.893,2.122-10,6.516-13.9,10.646-9.685,10.253-18.565,21-27.757,31.568a74.7,74.7,0,0,1-10.36,9.6,40.274,40.274,0,0,1-4.749,2.291c-.58.154-1.151.288-1.731.406l-.07-.018c-.25-.121-.495-.247-.737-.381a69.246,69.246,0,0,1-9.219-8.363c-3.508-3.913-6.856-7.927-10.125-11.993a84.778,84.778,0,0,0-9.754-10.9,33.9,33.9,0,0,0-4.734-3.159,29.755,29.755,0,0,0-3.86-1.468,8.287,8.287,0,0,0-2.416-.514,25.223,25.223,0,0,0-8.575.116,37.238,37.238,0,0,0-6.61,2.031,55.378,55.378,0,0,0-9.6,5.049c-3.359,2.173-6.689,4.371-9.92,6.667-4.873,3.468-9.73,6.936-14.7,10.3a75.464,75.464,0,0,1-10.418,5.482c-.9.256-1.8.477-2.723.657h-.017q-.244-.123-.486-.252a123.025,123.025,0,0,1-14.522-13.025c-2.21-2.214-4.43-4.419-6.738-6.559a56.755,56.755,0,0,0-6.2-5.1,26.416,26.416,0,0,0-8.359-4.113,24.5,24.5,0,0,0-7.131-.829,24.16,24.16,0,0,0-5.9.953,45.529,45.529,0,0,0-4.43,1.659,25.049,25.049,0,0,0-3.88,2.388,43.866,43.866,0,0,0-7.121,6.052c-2.916,2.919-5.559,6.053-8.162,9.179-4.706,5.669-8.674,11.735-13.477,17.349a40.793,40.793,0,0,1-3.312,3.018c-1.77-.869-3.456-1.838-5.139-2.847-2.985-2.082-5.832-4.252-8.629-6.526-3.388-2.745-6.551-5.7-9.714-8.631q-4.449-4.13-8.909-8.259c-1.375-1.268-2.779-2.529-4.242-3.723-3.7-3.034-7.554-6.052-12.161-8.075-1.444-.531-2.887-1.037-4.341-1.534-.4-.091-.805-.191-1.208-.29q-2.3-.312-4.607-.539a24.017,24.017,0,0,0-7.9,1.153,22.473,22.473,0,0,0-4.194,1.633,32.6,32.6,0,0,0-4.823,3.142,25.689,25.689,0,0,0-3.968,3.7,143.436,143.436,0,0,0-9.822,11.674c-2.524,3.4-4.961,6.84-7.4,10.281-2.548,3.581-5.078,7.193-7.894,10.631l-.04-.024c-7.131-4.818-13.964-9.976-20.737-15.134-7.936-6.035-15.519-12.5-24.183-17.809a56.468,56.468,0,0,0-7.219-3.764,57.227,57.227,0,0,0-6.3-2.181,33.858,33.858,0,0,0-6.424-.846c-1.561.083-3.1.241-4.645.465a27.682,27.682,0,0,0-5.648,1.749,56.414,56.414,0,0,0-9.066,5.332,85.607,85.607,0,0,0-10.647,8.746c-7.2,6.686-13.456,14.117-19.865,21.341-1.1,1.186-2.207,2.358-3.38,3.482-.861-.86-1.69-1.744-2.512-2.624-5.094-5.73-9.878-11.655-15.025-17.348-1.866-2.065-3.753-4.105-5.688-6.111a54.566,54.566,0,0,0-4.606-4.17,26.641,26.641,0,0,0-7.464-4.362,19.329,19.329,0,0,0-3.969-1.268,23.247,23.247,0,0,0-5.412-.448,27.049,27.049,0,0,0-9.252,2.189,64.6,64.6,0,0,0-6.807,3.1,188.563,188.563,0,0,0-24.212,15.654c-7.265,5.4-14.36,11-21.938,16.1a58.665,58.665,0,0,1-8.325,4.456c-.832.234-1.648.426-2.5.589-.122,0-.244,0-.367,0l-.144-.033c-.107-.051-.212-.1-.317-.156a41.819,41.819,0,0,1-3.947-3.516,93.708,93.708,0,0,1-5.968-8.2c-1.867-2.852-3.585-5.779-5.432-8.639-3.28-5.091-6.748-10.223-11.767-14.261a20.525,20.525,0,0,0-7.534-3.789,16.866,16.866,0,0,0-4.292-.655,33.2,33.2,0,0,0-5.363.456c-1.316.381-2.612.821-3.87,1.318a27.008,27.008,0,0,0-3.428,1.816c-1.561.954-3.045,2-4.547,3.018a171.305,171.305,0,0,0-17.327,13.979c-5.795,5.153-11.268,10.63-17.718,15.214a48.483,48.483,0,0,1-4.709,2.516c-.392.114-.784.217-1.182.313-5.283-3.993-9.674-8.814-14.118-13.45-4.312-4.477-8.594-9-13.29-13.2-5.284-4.718-11.05-9.369-18.318-11.765a28.559,28.559,0,0,0-7.475-1.194c-1.424.124-2.838.306-4.233.539-1.307.414-2.6.862-3.879,1.343a33.49,33.49,0,0,0-5.452,3.607,42.418,42.418,0,0,0-4.754,4.833c-3.808,4.195-7.459,8.482-11.241,12.69-2.722,2.866-5.442,5.741-8.334,8.495a110.3,110.3,0,0,1-12.253,10.513c-.676.4-1.355.765-2.053,1.107-3.421-2.787-6.435-5.972-9.5-9.025s-6.12-6.1-9.273-9.071c-4.98-4.685-10.205-9.336-16.334-12.951a29.591,29.591,0,0,0-7.347-3.325,14.36,14.36,0,0,0-4.086-.688c-.491-.05-.992-.091-1.493-.141a36.093,36.093,0,0,0-3.782.489c-1.158.39-2.3.8-3.417,1.26a11.837,11.837,0,0,0-3.684,2.786,38.113,38.113,0,0,0-4.145,5.257,156.759,156.759,0,0,0-12.012,22.046c-1.651,3.549-3.016,7.172-4.371,10.8-.639,1.733-1.16,3.5-1.876,5.207-1.062,2.545-2.1,5.082-3.271,7.595a1.894,1.894,0,0,0,1.1,2.28,2.668,2.668,0,0,0,3.261-.73c2.73-3.971,5.716-7.736,8.859-11.475,2.878-3.424,5.933-6.749,8.919-10.107,5.268-5.9,10.466-11.851,15.731-17.75.333.183.663.37.993.562,7.6,5.265,13.967,11.673,20.286,17.984,2.485,2.479,4.94,4.983,7.484,7.421,2.515,2.413,5.019,4.933,8.261,6.707a18.993,18.993,0,0,0,6.217,2.173,21.641,21.641,0,0,0,10.373-.9c7.366-2.421,12.926-7.346,18.426-11.964,3.006-2.529,5.727-5.365,8.5-8.093,5.2-5.118,10.08-10.457,14.958-15.8,1.527-1.616,3.039-3.23,4.73-4.709.706.36,1.393.741,2.075,1.144,7.925,5.608,14.364,12.627,20.846,19.375,3.2,3.325,6.424,6.625,9.822,9.808a45.086,45.086,0,0,0,7.966,6.128,11.269,11.269,0,0,0,2.259,1.135c.874.316,1.748.622,2.623.937a12.809,12.809,0,0,0,4.155.68,26.906,26.906,0,0,0,11.226-1.4c7.927-2.57,14.409-7.429,20.283-12.47,3.094-2.653,6.07-5.414,9.125-8.093a234.791,234.791,0,0,1,18.358-14.822c4.517,5.537,7.877,11.693,11.747,17.551a73.925,73.925,0,0,0,7.5,9.568,51.738,51.738,0,0,0,4.686,4.46,29.5,29.5,0,0,0,3.427,2.363,24.359,24.359,0,0,0,5.3,2.421c5.706,2.032,12.306,1.617,18.023-.165,8.035-2.5,14.615-7.147,21.118-11.707,3.084-2.164,6.079-4.42,9.075-6.667,5.769-4.312,11.51-8.631,17.485-12.724a113.949,113.949,0,0,1,16.474-8.936,64.641,64.641,0,0,1,8.45,7.941c4.85,5.48,9.537,11.053,14.432,16.5a87.007,87.007,0,0,0,9.341,9.427,26.069,26.069,0,0,0,3.055,2.073,10.084,10.084,0,0,0,3.536,1.467,13.307,13.307,0,0,0,4.862.913,29.729,29.729,0,0,0,5.353-.639c3.418-.746,6.267-2.795,8.919-4.618a39.946,39.946,0,0,0,5.019-4.428c5.363-5.2,10.038-10.894,15.274-16.185a121.467,121.467,0,0,1,16.741-14.571c.87-.521,1.749-1.014,2.662-1.475l.276.073a51.763,51.763,0,0,1,6.551,3.257c6.848,4.661,13.244,9.761,19.747,14.756,7.259,5.572,14.665,11.069,22.317,16.243a57.253,57.253,0,0,0,8.819,5.281,20.68,20.68,0,0,0,9.312,1.883,19.363,19.363,0,0,0,7.406-1.7,42.414,42.414,0,0,0,5.382-3.3,20.763,20.763,0,0,0,2.161-1.924c1.454-1.393,2.741-2.926,4.077-4.394,1.325-1.451,2.485-3.01,3.673-4.544,1.463-1.881,2.878-3.78,4.293-5.687,4.834-6.49,9.512-13.021,14.91-19.18.555-.552,1.122-1.089,1.708-1.61.1.057.209.115.313.173,6.282,4.5,11.65,9.908,17.2,15.02a163.615,163.615,0,0,0,18.485,15.231c2.269,1.55,4.6,3.027,6.945,4.486a47.181,47.181,0,0,0,6.3,3.283,27.077,27.077,0,0,0,11.138,2.255,24.392,24.392,0,0,0,9.577-2.23,41.8,41.8,0,0,0,7.868-4.934,53.288,53.288,0,0,0,7.15-7.2c1.327-1.509,2.614-3.052,3.841-4.618,4.5-5.763,8.879-11.569,13.724-17.12,1.206-1.237,2.419-2.456,3.718-3.613,2.214,1.819,4.255,3.788,6.308,5.75,2.367,2.255,4.656,4.56,7,6.824,2.219,2.139,4.468,4.286,6.884,6.277.757.621,1.523,1.243,2.279,1.865a55.074,55.074,0,0,0,6.394,4.32,20.453,20.453,0,0,0,4.43,1.774,14.3,14.3,0,0,0,3.242.912c4.007.87,8.064.415,12.061-.158a34.471,34.471,0,0,0,7.5-2.321,63.157,63.157,0,0,0,6.434-2.977,109.528,109.528,0,0,0,10.53-6.592c2.848-1.948,5.687-3.913,8.437-5.952,5.157-3.823,10.248-7.693,15.573-11.348,1.425-.856,2.851-1.677,4.356-2.4a46.694,46.694,0,0,1,3.826,3.609c5.82,6.463,11.621,12.927,17.91,19.072a76.822,76.822,0,0,0,7.387,6.351,26.97,26.97,0,0,0,8.683,4.552,25.388,25.388,0,0,0,11.629.556,46.95,46.95,0,0,0,8.094-2.454,37.83,37.83,0,0,0,8.408-4.561,81.5,81.5,0,0,0,8.349-6.807c3.378-3.018,6.335-6.434,9.36-9.7,2.8-3.017,5.569-6.052,8.369-9.07,3.034-3.266,6.07-6.534,9.164-9.759,1.748-1.807,3.5-3.615,5.264-5.406,1.345-1.375,2.7-2.738,4.142-4.033,1.959,2.939,3.523,6.068,5.287,9.091a102.254,102.254,0,0,0,7.357,11.152,73.1,73.1,0,0,0,9.45,9.916,54.363,54.363,0,0,0,4.38,3.4,37.472,37.472,0,0,0,6.885,4,27.526,27.526,0,0,0,6.9,1.948,28.637,28.637,0,0,0,4.765.4,38.314,38.314,0,0,0,6.521-.713,34.284,34.284,0,0,0,7.22-2.255,55.5,55.5,0,0,0,7.534-3.673c8.564-4.892,15.921-11.276,23.14-17.478,2.564-2.2,5.1-4.427,7.642-6.642,2.695-2.334,5.41-4.692,8.34-6.825.169.152.337.308.5.465,2.514,3,4.676,6.19,7,9.3,2.23,2.993,4.509,5.961,6.807,8.921,2.092,2.7,4.243,5.423,6.561,8a54.978,54.978,0,0,0,7.072,7.13,18.737,18.737,0,0,0,6.876,3.467,26.353,26.353,0,0,0,10.47.3,71.973,71.973,0,0,0,15.814-5.315c2.74-1.193,5.363-2.537,8.015-3.863,3.841-1.924,7.524-4.022,11.236-6.111,1.474-.829,2.859-1.774,4.273-2.661,2.22-1.394,4.538-2.737,6.66-4.246,1.7-1.2,3.388-2.421,5.077-3.631,2.614-1.874,4.922-3.972,7.368-6a5.547,5.547,0,0,0,1.149-7.545,7.359,7.359,0,0,0-4.411-2.869,9.332,9.332,0,0,0-5.687.63c-.386.141-.768.284-1.152.427-2.566.891-5.157,1.755-7.609,2.84-2.092.928-4.194,1.857-6.286,2.786-3.252,1.442-6.345,3.159-9.488,4.742-8.387,4.231-16.5,8.768-25.376,12.235-1.145.358-2.293.671-3.47.941q-.555-.505-1.08-1.033a179.832,179.832,0,0,1-11.553-16.28c-2.043-3.109-4.107-6.193-6.228-9.261a49.911,49.911,0,0,0-3.281-4.17c-.933-1.054-1.9-2.09-2.9-3.1a24.214,24.214,0,0,0-20.44-6.153c-7.593,1.269-13.319,6.128-18.564,10.613-2.878,2.463-5.648,5-8.447,7.529a194.132,194.132,0,0,1-19.2,15.756,54.882,54.882,0,0,1-7.621,3.938c-.888.246-1.764.449-2.673.624-.143,0-.286.006-.43.006-.308-.063-.612-.133-.916-.209-.712-.338-1.4-.7-2.069-1.094a58.392,58.392,0,0,1-7.122-6.2,70.261,70.261,0,0,1-7.978-11.366c-1.778-3.168-3.477-6.368-5.225-9.552a26.78,26.78,0,0,0-9.774-10.63,21.285,21.285,0,0,0-6.944-2.544,22.865,22.865,0,0,0-4.153-.379c-.164,0-.328,0-.493.005Zm-2.8,18.564a9.723,9.723,0,0,1,1.384.495q-.693-.246-1.384-.495Zm7.023.141q-.51.184-1.025.367.5-.2,1.025-.367Zm100.709,4.264-.2.022.2-.022Zm1.365.167.107.038-.107-.037Zm-.949.133,0,0-.126.044.124-.046Zm-216.174,15.218,0,0c-.139.017-.278.032-.416.047.137-.019.274-.036.411-.05Zm1.107.139c.114.04.227.082.338.127l-.348-.123.01,0Zm-.411.191q.348.219.68.459l-.691-.453.011-.006Zm-105.625,1.694q.443.139.868.31l-.868-.31Zm-100.207.6-.692.077c.228-.033.46-.059.692-.077Zm-1.295.444c.1.014.19.028.284.045l-.3-.033.014-.012Zm364.3.261c-.211.029-.422.053-.633.074l0,0,.629-.072Zm-.653.075h0l-.019,0,.021,0Zm-476.071,1-.841.1c.28-.046.56-.078.841-.1Zm1.352.005c.283.022.566.055.851.1l-.857-.1.006,0Zm-.67.1-1.043.37q.512-.21,1.043-.37Zm575.443.37.324.213-.011,0c-.106-.07-.211-.142-.313-.216Zm1.708.191c-.3.046-.6.08-.9.1h0l.9-.1Zm-673.33,2.85c.182.016.366.035.548.06q-.274-.029-.548-.06Zm-.8.117q.425.134.837.3c-.282-.1-.563-.2-.845-.3l.008,0Zm-222.3.606-.54.062c.179-.026.358-.047.54-.062Zm-2.374.542.014.007-.252.09c.078-.034.159-.066.238-.1Zm.988.215c.066.023.132.048.2.073l-.2-.071v0Zm105.433.264c.17.054.336.113.5.175l-.5-.175Zm6.246.662-.6.068h0q.294-.045.6-.067Zm466.3.208,1.233.438c-.419-.126-.83-.273-1.233-.438Zm-.147.514.648.075c-.216-.021-.432-.045-.648-.075Zm-581.111,1.426c-.421.467-.847.929-1.269,1.39l1.269-1.39Zm684.823,5.083c.547.06,1.1.12,1.641.182a10.366,10.366,0,0,1-1.641-.182Zm-409.006,2.022c-.58.631-1.156,1.264-1.737,1.894.578-.629,1.158-1.265,1.737-1.894Zm220.5,3.282.669.076c-.225-.019-.448-.045-.669-.076Zm-345.858,6.8c.269.18.541.358.812.537-.278-.169-.549-.347-.812-.537Zm-.03.506,1.242.439a12.42,12.42,0,0,1-1.242-.439Zm-97.6.092.5.056c-.167-.016-.334-.034-.5-.056Zm97.8.423c.287.03.574.063.861.1-.288-.024-.574-.055-.861-.1Zm-201.748,2.76.552.36-.016.008c-.182-.118-.361-.24-.536-.368Zm-1.5.564,1.3.145-.017.007-.01,0a9.2,9.2,0,0,1-1.275-.154Zm2.877.092c-.062.008-.125.014-.187.021h0l.189-.02Z" transform="translate(-504.796 -1565.664)" fill="rgb(9 175 244)" stroke="rgb(9 175 244)" stroke-width="8"></path></svg>
                      </span>
                      <span className='design-element position-absolute z-n1 start-0 top-0 rounded-circle opacity-25'></span>
                    </h1>
                    <div className="col-10">
                      <p className='opacity-75 fs-20 text-white mb-32 fw-normal'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed architecto dolorum inventore totam adipisci</p>
                    </div>
                    <div className="col-12 ">
                      <div className='d-flex w-max-content gap-4'>
                        <Link className='ani-btn position-relative btn-outline btn-2 d-inline-block fs-19 color-blue-1 border-blue-1 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium transition-0-3'>Start Now</Link>
                        <div>
                          <Link href='https://www.youtube.com/watch?v=QI4_dGvZ5yE'>
                            <div className='play-btn btn-3 fw-900 text-white fs-24 d-flex justify-content-center align-items-center rounded-circle bg-blue-2 position-relative'>
                              <RiPlayFill />
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="section-1-2 col-6 main-animation" ref={el => tiltRef.current[0] = el}>
                <div className='position-relative'>
                  <div>
                    <img className='img-fluid' src="	https://amincods.com/html/flex-it/assets/images/hero/illustration-3.png" alt="" />
                    <div className="radar position-absolute w-90 inset-0 rounded-circle bg-blue-2 z-n1 top-0 left-0"></div>
                    <div className="orbit position-absolute w-100 inset-0 rounded-circle bg-transparent z-n1"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-2 position-relative py-100 jost'>
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div className="col-5">
                <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">SERVICES</div>
                <h1 className='text-white fs-48 fw-medium position-relative d-inline-block mb-12'>
                  Services We Offer
                </h1>
                <p className='opacity-75 fs-18 text-white mb-4 fw-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit Omnis <br /> id atque  dignissimos repellat quae ullam.</p>
              </div>
              <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1 ani-btn-2 transition-0-3'>See All Services <BsArrowRight className='right-arrow-icon fs-24 transition-0-3' /> </Link>
            </div>
            <div className='row'>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <TbDeviceImacCode className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>Web Development</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder ani-btn-3 transition-0-3'>Read More <BsArrowRight className='right-arrow-icon fs-24 transition-0-3' /></Link>
                </div>
              </div>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <PiCodesandboxLogoDuotone className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>Digital Marketing</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                </div>
              </div>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <SiGogdotcom className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>SaaS products</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                </div>
              </div>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <GrUserSettings className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>Apps development</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                </div>
              </div>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <BsSearch className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>SEO services</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                </div>
              </div>
              <div className="col-4 mt-4">
                <div className="service-box p-32 border border-blue-2 rounded-3 position-relative transition-0-3 z-0">
                  <PiStrategy className='service-icon transition-0-3 fs-60 color-blue-1 mb-3' />
                  <div className='text-white mb-4'>
                    <h3 className='fs-24 fw-bolder mb-4'>Data Analy</h3>
                    <p className='fs-18 opacity-0-85'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                  </div>
                  <Link className='service-link transition-0-3 text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-3 position-relative py-100 jost'>
          <div className="container">
            <div className="row">
              <div className="col-6">
                <div>
                  <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">SERVICES</div>
                  <div className='mb-40'>
                    <h2 className='position-relative fs-48 text-white letter-spacing-1-5'>Trusted By Worldwide Clients Since
                      <span className='color-blue-1 position-relative'> 1980.
                        <svg className='aboutus-underline position-absolute left-50 top-100' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7.7,145.6C109,125,299.9,116.2,401,121.3c42.1,2.2,87.6,11.8,87.3,25.7" fill="#00000000" stroke="rgb(9 175 244)" stroke-width="8"></path></svg>
                      </span>
                    </h2>
                  </div>
                  <p className='opacity-75 fs-18 text-white mb-4 fw-normal mb-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. A officia molestiae dolorum tempora ut accusamus cupiditate! Nesciunt tempora reiciendis libero voluptate!</p>
                  <div>
                    <div className="row">
                      <div className="col-6">
                        <div className="d-flex mb-48">
                          <div className='fs-32 color-blue-1 p-12 rounded-1 bg-blue-3 h-max-content d-flex mr-20 ani-btn transition-0-3'><PiMedalLight /></div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>First On Field</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, iste</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex mb-48">
                          <div className='fs-32 color-blue-1 p-12 rounded-1 bg-blue-3 h-max-content d-flex mr-20 ani-btn transition-0-3'><PiGameController /></div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>Easy To Reach </h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, iste</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex mb-48">
                          <div className='fs-32 color-blue-1 p-12 rounded-1 bg-blue-3 h-max-content d-flex mr-20 ani-btn transition-0-3'><GrMapLocation /></div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>Worldwide Services</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, iste</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex mb-48">
                          <div className='fs-32 color-blue-1 p-12 rounded-1 bg-blue-3 h-max-content d-flex mr-20 ani-btn transition-0-3'><PiHandCoins /></div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>24/7 Support</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, iste</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='d-flex justify-content-between align-items-center'>
                    <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1 ani-btn-2 transition-0-3'>Get In Touch</Link>
                    <div>
                      <img className='signature-img' src="https://amincods.com/html/flex-it/assets/images/about/signature-light.png" alt="" />
                      <div className='text-center color-blue-1 mt-n5'>CEO & Founder </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-6 main-animation d-flex align-items-center" ref={el => tiltRef.current[1] = el} >
                <div className='position-relative '>
                  <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/about/1.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-4 position-relative py-100 jost'>
          <div className="container">
            <div className="row">
              <div className="col-6 main-animation d-flex align-items-center" ref={el => tiltRef.current[2] = el} >
                <div className='position-relative '>
                  <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/about/2.png" alt="" />
                </div>
              </div>
              <div className="col-6">
                <div>
                  <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">SERVICES</div>
                  <div className='mb-40'>
                    <h2 className='position-relative fs-48 text-white letter-spacing-1-5'>Why Our Customers <br /> Choose
                      <span className='color-blue-1 position-relative'> Working
                        <svg className='aboutus-underline position-absolute left-50 top-100' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 150" preserveAspectRatio="none"><path d="M7.7,145.6C109,125,299.9,116.2,401,121.3c42.1,2.2,87.6,11.8,87.3,25.7" fill="#00000000" stroke="rgb(9 175 244)" stroke-width="8"></path></svg>
                      </span>
                      <span> With Us</span>
                    </h2>
                  </div>
                  <p className='opacity-75 fs-18 text-white mb-4 fw-normal mb-5 lh-1-7'>Lorem ipsum dolor sit amet consectetur adipisicing elit. A officia molestiae dolorum tempora ut accusamus cupiditate! Nesciunt tempora reiciendis libero voluptate!</p>
                  <div>
                    <div className="row">
                      <div className="col-12">
                        <div className="d-flex mb-48">
                          <div className='fs-48 fw-bold lh-0-8 color-blue-1 h-max-content d-flex mr-20'>01.</div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>Latest Technologies</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="d-flex mb-48">
                          <div className='fs-48 fw-bold lh-0-8 color-blue-1 h-max-content d-flex mr-20'>02.</div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>Uniqe Solutions</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="d-flex mb-48">
                          <div className='fs-48 fw-bold lh-0-8 color-blue-1 h-max-content d-flex mr-20'>03.</div>
                          <div>
                            <h5 className='fs-24 fw-medium mb-12 h-max-content text-white'>Powerful Strategies</h5>
                            <p className='opacity-75 fs-16 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.</p>
                          </div>
                        </div>
                      </div>
                      <div className='d-flex align-items-center'>
                        <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1 ani-btn-2 transition-0-3 '>Get In Touch</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-5 position-relative jost' ref={sectionRef}>
          <div className='img-2 py-80'>
            <div className="container">
              <div className="row">
                <div className="col-3 main-animation" ref={el => tiltRef.current[3] = el}>
                  <div className='border-top-bold border border-blue-2 text-center p-32 bg-blue-4'>
                    <VscLightbulbSparkle className='fs-48 color-blue-1 opacity-0-65' />
                    <p className='fs-48 text-white fw-semibold lh-1-6 mb-0'><span className='counter'>750</span><span>+</span></p>
                    <span className='fs-20 fw-normal text-white'>Finished Projects</span>
                  </div>
                </div>
                <div className="col-3 main-animation" ref={el => tiltRef.current[4] = el}>
                  <div className='border-top-bold border border-blue-2 text-center p-32 bg-blue-4'>
                    <TbMessageMinus className='fs-48 color-blue-1 opacity-0-65' />
                    <p className='fs-48 text-white fw-semibold lh-1-6 mb-0'><span className='counter'>23</span><span>+</span></p>
                    <span className='fs-20 fw-normal text-white'>Created jobs</span>
                  </div>
                </div>
                <div className="col-3 main-animation" ref={el => tiltRef.current[5] = el}>
                  <div className='border-top-bold border border-blue-2 text-center p-32 bg-blue-4'>
                    <IoPersonOutline className='fs-48 color-blue-1 opacity-0-65' />
                    <p className='fs-48 text-white fw-semibold lh-1-6 mb-0'><span className='counter'>200</span><span>+</span></p>
                    <span className='fs-20 fw-normal text-white'>Happy Customers</span>
                  </div>
                </div>
                <div className="col-3 main-animation" ref={el => tiltRef.current[6] = el}>
                  <div className='border-top-bold border border-blue-2 text-center p-32 bg-blue-4'>
                    <GiBullseye className='fs-48 color-blue-1 opacity-0-65' />
                    <p className='fs-48 text-white fw-semibold lh-1-6 mb-0'><span className='counter'>28</span><span>+</span></p>
                    <span className='fs-20 fw-normal text-white'>Years Of Exprience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-6 position-relative py-80 jost'>
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div className="col-5">
                <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">PORTFOLIO</div>
                <h1 className='text-white fs-48 fw-medium position-relative d-inline-block mb-12'>
                  Awesome portfolio
                </h1>
              </div>
              <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1 ani-btn-2 transition-0-3'>See More <BsArrowRight className='right-arrow-icon fs-24 transition-0-3' /> </Link>
            </div>
            <div>
              <ul className='d-flex text-white fs-20 ps-0 mb-4'>
                <li className='portfolio-btn ms-05 mr-20 fw-normal position-relative z-1 transition-0-3 cursor-pointer'>All</li>
                <li className='portfolio-btn ms-05 mr-20 fw-normal position-relative z-1 transition-0-3 cursor-pointer'>Mobile Apps</li>
                <li className='portfolio-btn ms-05 mr-20 fw-normal position-relative z-1 transition-0-3 cursor-pointer'>Cloud</li>
                <li className='portfolio-btn ms-05 mr-20 fw-normal position-relative z-1 transition-0-3 cursor-pointer'>Data Analaysis</li>
                <li className='portfolio-btn ms-05 mr-20 fw-normal position-relative z-1 transition-0-3 cursor-pointer'>Hosting</li>
              </ul>
            </div>
            <div>
              <div className="row">
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/1.jpg" alt="" /></Link>
                  </div>
                </div>
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/2.jpg" alt="" /></Link>
                  </div>
                </div>
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/3.jpg" alt="" /></Link>
                  </div>
                </div>
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/4.jpg" alt="" /></Link>
                  </div>
                </div>
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/5.jpg" alt="" /></Link>
                  </div>
                </div>
                <div className="col-4 p-08">
                  <div>
                    <Link><img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/portfolio/6.jpg" alt="" /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-7 position-relative py-80 jost bg-blue-2'>
          <div className="container">
            <div className='text-center mb-5'>
              <h2 className='fs-28 fw-medium letter-spacing-1-5 text-white opacity-0-35'>Trusted By Over 500 Clients Around The World</h2>
            </div>
            <div className='client-slider'>
              <Slider {...settings1}>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/1-white.png" alt="" /></Link>
                  </div>
                </div>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/2-white.png" alt="" /></Link>
                  </div>
                </div>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/3-white.png" alt="" /></Link>
                  </div>
                </div>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/4-white.png" alt="" /></Link>
                  </div>
                </div>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/5-white.png" alt="" /></Link>
                  </div>
                </div>
                <div>
                  <div className='client-img bg-white rounded-3' >
                    <Link class='text-center d-flex justify-content-center'><img className='img-fluid logo' src="	https://amincods.com/html/flex-it/assets/images/clients-logos/6-white.png" alt="" /></Link>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </section>
        <section className='section-8 position-relative py-80 jost'>
          <div className="container">
            <div className="section-8-1 d-flex justify-content-between align-items-center mb-5">
              <div className="col-5">
                <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">PRICING PLANS</div>
                <h1 className='text-white fs-48 fw-medium position-relative d-inline-block mb-12'>
                  Affordable Pricing Plans
                </h1>
                <p className='opacity-75 fs-18 text-white mb-4 fw-normal text-capitalize'>Lorem ipsum dolor sit amet consectetur adipisicing elit Omnis <br /> id atque  dignissimos repellat quae ullam.</p>
              </div>
              <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>See All Plans <BsArrowRight className='right-arrow-icon fs-24' /> </Link>
            </div>
            <div className='section-8-2'>
              <div className="row">
                <div className="col-3">
                  <div className='border border-blue-2 rounded-top-3'>
                    <div className='text-center py-32 px-3'>
                      <HiTv className='fs-64 color-blue-1 opacity-0-75 mb-3' />
                      <h4 className='fs-24 fw-semibold text-white mb-20'>Free Plan</h4>
                      <div className='plan-price'>
                        <h3 className='price text-white fs-64 fw-semibold position-relative'>00<sup className='currency-symbol-1 fs-24 fw-medium color-blue-1 position-absolute'>$</sup></h3>
                        <span className='fs-18 fst-italic opacity-0-75 text-white p-1'>Per Project</span>
                      </div>
                      <hr className='w-50 border border-2 border-blue-1 opacity-100 mx-auto' />
                      <ul className='ps-0'>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 150 Lorem, ipsum dolor. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 20 Lorem ipsum dolor sit . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> Lorem ipsum dolor sit. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> free Lorem ipsum dolor . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> added Lorem ipsum dolor. </span></li>
                      </ul>
                      <Link className='btn-outline d-inline-block fs-19 color-blue-1 border-blue-1 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>Select Plan </Link>
                    </div>
                  </div>
                </div>
                <div className="col-3">
                  <div className='border border-blue-2 rounded-top-3'>
                    <div className='text-center py-32 px-3'>
                      <LiaVrCardboardSolid className='fs-64 color-blue-1 opacity-0-75 mb-3' />
                      <h4 className='fs-24 fw-semibold text-white mb-20'>Standerd Plan</h4>
                      <div className='plan-price'>
                        <h3 className='price text-white fs-64 fw-semibold position-relative'>85<sup className='currency-symbol-1 fs-24 fw-medium color-blue-1 position-absolute'>$</sup></h3>
                        <span className='fs-18 fst-italic opacity-0-75 text-white p-1'>Per Project</span>
                      </div>
                      <hr className='w-50 border border-2 border-blue-1 opacity-100 mx-auto' />
                      <ul className='ps-0'>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 150 Lorem, ipsum dolor. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 20 Lorem ipsum dolor sit . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> Lorem ipsum dolor sit. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> free Lorem ipsum dolor . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> added Lorem ipsum dolor. </span></li>
                      </ul>
                      <Link className='btn-outline d-inline-block fs-19 color-blue-1 border-blue-1 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>Select Plan </Link>
                    </div>
                  </div>
                </div>
                <div className="col-3">
                  <div className='border border-blue-2 bg-blue-2 rounded-top-3 position-relative'>
                    <div className='text-center py-32 px-3'>
                      <BsFillBoxSeamFill className='fs-64 text-white opacity-0-75 mb-3' />
                      <h4 className='fs-24 fw-semibold text-white mb-20'>Pro Plan</h4>
                      <div className='plan-price'>
                        <h3 className='price text-white fs-64 fw-semibold position-relative'>150<sup className='currency-symbol-2 fs-24 fw-medium color-blue-1 position-absolute'>$</sup></h3>
                        <span className='fs-18 fst-italic opacity-0-75 text-white p-1'>Per Project</span>
                      </div>
                      <hr className='w-50 border border-2 border-white opacity-100 mx-auto' />
                      <ul className='ps-0'>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 150 Lorem, ipsum dolor. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 20 Lorem ipsum dolor sit . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> Lorem ipsum dolor sit. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> free Lorem ipsum dolor . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> added Lorem ipsum dolor. </span></li>
                      </ul>
                      <Link className='btn-outline d-inline-block fs-19 text-white border-white text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>Select Plan </Link>
                    </div>
                  </div>
                </div>
                <div className="col-3">
                  <div className='border border-blue-2 rounded-top-3'>
                    <div className='text-center py-32 px-3'>
                      <PiShapesBold className='fs-64 color-blue-1 opacity-0-75 mb-3' />
                      <h4 className='fs-24 fw-semibold text-white mb-20'>Ultimate Plan</h4>
                      <div className='plan-price'>
                        <h3 className='price text-white fs-64 fw-semibold position-relative'>210<sup className='currency-symbol-2 fs-24 fw-medium color-blue-1 position-absolute'>$</sup></h3>
                        <span className='fs-18 fst-italic opacity-0-75 text-white p-1'>Per Project</span>
                      </div>
                      <hr className='w-50 border border-2 border-blue-1 opacity-100 mx-auto' />
                      <ul className='ps-0'>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 150 Lorem, ipsum dolor. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> 20 Lorem ipsum dolor sit . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> Lorem ipsum dolor sit. </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> free Lorem ipsum dolor . </span></li>
                        <li className='py-12'><span className='fs-16 text-capitalize text-white'> added Lorem ipsum dolor. </span></li>
                      </ul>
                      <Link className='btn-outline d-inline-block fs-19 color-blue-1 border-blue-1 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>Select Plan </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-9 position-relative jost'>
          <div className="img-3 py-80">
            <div className="container">
              <div className="section-9-1 d-flex justify-content-center align-items-center mb-5">
                <div className="col-5 text-center">
                  <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3 d-flex justify-self-center">TESTIMONIALS</div>
                  <h1 className='text-white fs-48 fw-medium position-relative d-inline-block mb-12'>
                    Customers Testmonials
                  </h1>
                </div>
              </div>
              <div className='Customer-slider row'>
                <div className="col-10 mx-auto">
                  <Slider {...settings2}>
                    <div>
                      <div className='slider-content text-center d-flex align-items-center justify-content-center flex-column px-32'>
                        <div className="coustmer-img border border-3 rounded-circle border-blue-1 mb-32">
                          <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/testimonials/1.png" alt="" />
                        </div>
                        <div className="slider-text fs-24 fst-italic text-white lh-1-7 w-65">
                          <p className='mb-32'> ipsum dolor sit amet consectetur adipisicing elit. Quod, id sequi aut qui est ab, corporis quis maiores reiciendis explicabo odio tenetur nulla sint vel.</p>
                        </div>
                        <div className="slider-info">
                          <p className='fs-20 text-white mb-0'>Yusuf Amin</p>
                          <p className='fa-16 text-white opacity-75'>Founder</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className='slider-content text-center d-flex align-items-center justify-content-center flex-column px-32'>
                        <div className="coustmer-img border border-3 rounded-circle border-blue-1 mb-32">
                          <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/testimonials/2.png" alt="" />
                        </div>
                        <div className="slider-text fs-24 fst-italic text-white lh-1-7 w-65">
                          <p className='mb-32'> ipsum dolor sit amet consectetur adipisicing elit. Quod, id sequi aut qui est ab, corporis quis maiores reiciendis explicabo odio tenetur nulla sint vel.</p>
                        </div>
                        <div className="slider-info">
                          <p className='fs-20 text-white mb-0'>Fouad Osman</p>
                          <p className='fa-16 text-white opacity-75'>Officer</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className='slider-content text-center d-flex align-items-center justify-content-center flex-column px-32'>
                        <div className="coustmer-img border border-3 rounded-circle border-blue-1 mb-32">
                          <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/testimonials/3.png" alt="" />
                        </div>
                        <div className="slider-text fs-24 fst-italic text-white lh-1-7 w-65">
                          <p className='mb-32'> ipsum dolor sit amet consectetur adipisicing elit. Quod, id sequi aut qui est ab, corporis quis maiores reiciendis explicabo odio tenetur nulla sint vel.</p>
                        </div>
                        <div className="slider-info">
                          <p className='fs-20 text-white mb-0'>Fairouz Mhmd</p>
                          <p className='fa-16 text-white opacity-75'>Manager</p>
                        </div>
                      </div>
                    </div>
                  </Slider>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className='section-10 position-relative jost py-80'>
          <div className="container">
            <div className="section-10-1 d-flex justify-content-between align-items-center mb-5">
              <div className="col-5">
                <div className="it-title fs-16 color-blue-1 fw-bolder letter-spacing-1 w-max-content position-relative px-3">BLOG</div>
                <h1 className='text-white fs-48 fw-medium position-relative d-inline-block mb-12'>
                  Latest News
                </h1>
              </div>
              <Link className='btn-outline d-inline-block fs-19 text-white border-blue-1 bg-blue-2 text-decoration-none d-flex justify-content-center align-items-center letter-spacing-1 fw-medium gap-2 btn-space-1'>See All Posts <BsArrowRight className='right-arrow-icon fs-24' /> </Link>
            </div>
            <div className='section-10-2'>
              <div className="row">
                <div className="col-4">
                  <div className="post-box bg-blue-3 overflow-hidden rounded-1">
                    <Link>
                      <div className='position-relative mb-2'>
                        <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/blog/post-images/1.jpg" alt="" />
                        <div className="post-date position-absolute text-decoration-none text-white py-1 px-20 bg-blue-5 rounded-pill top-12 left-12">
                          <span>05 oct 2022</span>
                        </div>
                      </div>
                    </Link>
                    <div className="post-summary p-3">
                      <div className="post-info d-flex mb-2">
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><PiBookmarkSimpleLight className='fs-20 color-blue-1 me-2' /> Hosting</Link>
                        <span className='text-white opacity-75 mx-12 fs-14'>|</span>
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><IoPersonOutline className='fs-16 color-blue-1 me-2' /> Allan Moore</Link>
                      </div>
                      <div className="post-text">
                        <Link className='text-decoration-none'>
                          <h2 className='fs-24 text-white fw-semibold lh-base mb-2 text-capitalize'> How litespeed technology works to speed up your site </h2>
                        </Link>
                        <p className='opacity-75 text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.Iure nulla dolorem, voluptates molestiae</p>
                        <Link className='text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="post-box bg-blue-3 overflow-hidden rounded-1">
                    <Link>
                      <div className='position-relative mb-2'>
                        <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/blog/post-images/2.jpg" alt="" />
                        <div className="post-date position-absolute text-decoration-none text-white py-1 px-20 bg-blue-5 rounded-pill top-12 left-12">
                          <span>15 sep 2022</span>
                        </div>
                      </div>
                    </Link>
                    <div className="post-summary p-3">
                      <div className="post-info d-flex mb-2">
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><PiBookmarkSimpleLight className='fs-20 color-blue-1 me-2' /> Web Dev</Link>
                        <span className='text-white opacity-75 mx-12 fs-14'>|</span>
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><IoPersonOutline className='fs-16 color-blue-1 me-2' /> Mhmd Amin</Link>
                      </div>
                      <div className="post-text">
                        <Link className='text-decoration-none'>
                          <h2 className='fs-24 text-white fw-semibold lh-base mb-2 text-capitalize'>  give your website a new look and feel with themes </h2>
                        </Link>
                        <p className='opacity-75 text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.Iure nulla dolorem, voluptates molestiae</p>
                        <Link className='text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="post-box bg-blue-3 overflow-hidden rounded-1">
                    <Link>
                      <div className='position-relative mb-2'>
                        <img className='img-fluid' src="https://amincods.com/html/flex-it/assets/images/blog/post-images/3.jpg" alt="" />
                        <div className="post-date position-absolute text-decoration-none text-white py-1 px-20 bg-blue-5 rounded-pill top-12 left-12">
                          <span>27 aug 2022</span>
                        </div>
                      </div>
                    </Link>
                    <div className="post-summary p-3">
                      <div className="post-info d-flex mb-2">
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><PiBookmarkSimpleLight className='fs-20 color-blue-1 me-2' /> SEO</Link>
                        <span className='text-white opacity-75 mx-12 fs-14'>|</span>
                        <Link className='fs-14 text-decoration-none d-flex align-items-center text-white opacity-75' ><IoPersonOutline className='fs-16 color-blue-1 me-2' /> Yusuf Amin</Link>
                      </div>
                      <div className="post-text">
                        <Link className='text-decoration-none'>
                          <h2 className='fs-24 text-white fw-semibold lh-base mb-2 text-capitalize'> the role of domain names in SEO world explained </h2>
                        </Link>
                        <p className='opacity-75 text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.Iure nulla dolorem, voluptates molestiae</p>
                        <Link className='text-decoration-none color-blue-1 fw-bolder'>Read More <BsArrowRight className='right-arrow-icon fs-24' /></Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className='position-relative jost'>
          <div className="img-4 pt-64">
            <div className="container">
              <div className="row">
                <div className="col-4">
                  <img className='img-fluid mb-4' src="https://amincods.com/html/flex-it/assets/images/logo/logo-colored.png" alt="" />
                  <div>
                    <p className='color-white-1 fs-16 fw-medium lh-1-7 pe-3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Voluptatibus facere modi possimus dignissimos,
                      aliquam nobis eaque? Voluptatem magnam quisquam rem.
                    </p>
                  </div>
                  <div className="form-area mb-32">
                    <form action="">
                      <div className="field-group position-relative">
                        <label className='email-label color-white-1 text-capitalize ' htmlFor=""> Subscribe to our news letter</label>
                        <input className='email-input w-100 fs-18 bg-white-1 color-white-1 border-0 rounded-1 p-12' type="email" value="" name="EMAIL" id="email-input" placeholder="Email Address" autocomplete="off" />
                        <div className='position-absolute bottom-0 end-0'>
                          <input className='rounded-end-1 border-0 p-12 text-white bg-blue-2 letter-spacing-1 fs-18 fw-medium' type="submit" value="Subscribe" name="subscribe" />
                        </div>
                      </div>
                      <span class="text-white opacity-50 fs-14 text-capitalize">*we will not share your personal info</span>
                    </form>
                  </div>
                </div>
                <div className="col-2">
                  <h2 className='text-white fs-20 fw-semibold text-capitalize mb-24'>useful links</h2>
                  <ul className='p-0'>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Google</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Dribbble</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Linkedin</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Wikipedia</Link></li>
                  </ul>
                </div>
                <div className="col-2">
                  <h2 className='text-white fs-20 fw-semibold text-capitalize mb-24'>useful links</h2>
                  <ul className='p-0'>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Support</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Dashbord</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Drivers</Link></li>
                    <li className='pb-3'><BsArrowRight className='right-arrow-icon fs-12 color-blue-1 me-2' /><Link className='fs-14 text-white fw-medium text-decoration-none' >Projects</Link></li>
                  </ul>
                </div>
                <div className="col-4">
                  <h2 className='text-white fs-20 fw-semibold text-capitalize mb-24'>contact information</h2>
                  <ul className='p-0 mb-0'>
                    <li className='pb-4'><TfiEmail className='color-blue-1 fw-medium fs-24 me-1' /> <Link className='text-white text-decoration-none fs-14 align-middle'>example@support.com</Link></li>
                    <li className='pb-4'><IoLocationOutline className='color-blue-1 fw-medium fs-24 me-1' /> <Link className='text-white text-decoration-none fs-14 align-middle'>5 Xyz st., Abc, alexandria, egypt.</Link></li>
                    <li className='pb-4'><CiMobile2 className='color-blue-1 fw-medium fs-24 me-1' /> <Link className='text-white text-decoration-none fs-14 align-middle'>+20123456789</Link></li>
                  </ul>
                  <div className=" mb-2">
                    <ul className='d-flex gap-3 px-0 mb-0'>
                      <li><Link className='fs-24 text-white icon-box bg-blue-2 d-block d-flex justify-content-center align-items-center rounded-1'><BiLogoFacebook /></Link></li>
                      <li><Link className='fs-24 text-white icon-box bg-blue-2 d-block d-flex justify-content-center align-items-center rounded-1'><BiLogoYoutube /></Link></li>
                      <li><Link className='fs-24 text-white icon-box bg-blue-2 d-block d-flex justify-content-center align-items-center rounded-1'><BiLogoInstagram /></Link></li>
                      <li><Link className='fs-24 text-white icon-box bg-blue-2 d-block d-flex justify-content-center align-items-center rounded-1'><RiTwitterXFill /></Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="copyright py-2">
              <div className="container">
                <div className="row">
                  <div className="col-6">
                    <p className='text-white fw-semibold fs-14 mb-0'>© 2024 Created by: <Link className='text-white text-decoration-none'>amin-themes</Link></p>
                  </div>
                  <div className="col-6">
                    <div className='d-flex justify-content-end'>
                      <Link class='text-white fw-semibold text-decoration-none'>Terms of Use</Link>
                      <span className='color-blue-1 mx-1'>|</span>
                      <Link class='text-white fw-semibold text-decoration-none'>Privacy Policy.</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Flexit
