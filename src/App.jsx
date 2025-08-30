import React, { useEffect, useState, useRef } from 'react'
import Canvas from './Canvas'
import data from "./data"
import "./index.css";
import LocomotiveScroll from 'locomotive-scroll';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Role from './Role';





gsap.registerPlugin(ScrollTrigger);

const App = () => {

    const [showCanvas, setShowCanvas] = useState(false);
    const headingref = useRef(null);
    const growingSpan = useRef(null);
    // const textHover = useRef(null);
    const textHoverElement = useRef(null);

    const navContainerRef = useRef(null);
    const navbarRef = useRef(null);

    // Text animation refs
    const textAnimationRef = useRef(null);
    const textAnimation1Ref = useRef(null);
    const textAnimation1LeftRef = useRef(null);
    const textAnimation1RightRef = useRef(null);
    const textAnimation2Ref = useRef(null);
    const textAnimation2LeftRef = useRef(null);
    const textAnimation2RightRef = useRef(null);
    const textAnimation3Ref = useRef(null);
    const textAnimation3LeftRef = useRef(null);
    const textAnimation3RightRef = useRef(null);
    // Role heading ref
    const roleHeadingRef = useRef(null);
    // Line ref
    const lineRef1 = useRef(null);
    const lineRef2 = useRef(null);
    const lineRef3 = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        
        // LocomotiveScroll initialization (if needed)
        const locomotiveScroll = new LocomotiveScroll();

        

        // Mouse move handler for cursor animation
        const handleMouseMove = (e) => {
            if (growingSpan.current) {
                gsap.set(growingSpan.current, {
                    y: (e.clientY - 10) + 'px',
                    x: (e.clientX - 10) + 'px',
                });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);

        // mouse move handler for textHover
        const handleTextHover = (e) => {
            if (headingref.current) {
                gsap.set(textHoverElement.current, {
                    y: (e.clientY - 10) + 'px',
                    x: (e.clientX - 10) + 'px',
                });
            }
        };
        window.addEventListener('mousemove', handleTextHover);

        // Click handler for headingref
        const handleClick = (e) => {
            if (!growingSpan.current) return;
            if (!growingSpan.current._isScaled) {
                gsap.to(growingSpan.current, {
                    scale: 1000,
                    duration: 1,
                    ease: "power4.inOut",
                });
                gsap.to(textHoverElement.current, {
                    backgroundColor: "white",
                    duration: 0.1,
                });
                gsap.to(navContainerRef.current, {
                    backgroundColor: "#FD2C2A",
                });
                growingSpan.current._isScaled = true;
            } else {
                gsap.to(growingSpan.current, {
                    scale: 1,
                    opacity: 0,
                    duration: 0.3,
                    ease: "ease",
                    onComplete: () => {
                        growingSpan.current.style.opacity = 1;
                    }
                });
                gsap.to(textHoverElement.current, {
                    backgroundColor: "#FD2C2A",
                    duration: 0.1,
                });
                gsap.to(navContainerRef.current, {
                    backgroundColor: "white",
                });
                growingSpan.current._isScaled = false;
            }
            setShowCanvas((prev) => !prev);
        };
        if (headingref.current) {
            headingref.current.addEventListener('click', handleClick);
        }

        // Change navbar bottom border color when showCanvas changes
        if (navbarRef.current) {
            if (showCanvas) {
                navbarRef.current.style.borderBottom = '2px solid #F02A28';
            } else {
                navbarRef.current.style.borderBottom = '';
            }
        }

        // Change lineRef1 color when showCanvas changes
        if (lineRef1.current) {
            if (showCanvas) {
                lineRef1.current.style.backgroundColor = '#F02A28';
            } else {
                lineRef1.current.style.backgroundColor = '#F1EDED';
            }
        }

        // Change lineRef2 color when showCanvas changes
        if (lineRef2.current) {
            if (showCanvas) {
                lineRef2.current.style.backgroundColor = '#F02A28';
            } else {
                lineRef2.current.style.backgroundColor = '#F1EDED';
            }
        }

        // Change lineRef3 color when showCanvas changes
        if (lineRef3.current) {
            if (showCanvas) {
                lineRef3.current.style.backgroundColor = '#F02A28';
            } else {
                lineRef3.current.style.backgroundColor = '#F1EDED';
            }
        }

        // Text animation using GSAP
        if (textAnimation1LeftRef.current) {
            // console.log(textAnimation1LeftRef.current);
            const text = textAnimation1LeftRef.current.innerText;
            const splittedText = text.split("");
            const size = splittedText.length;
            console.log(size);
            var clutter = ""

            splittedText.forEach((e, id) => {
                clutter += `<span id="textAnim1LeftSpan${id}" style="z-index:${size - id}">${e}</span>`
            })
            textAnimation1LeftRef.current.innerHTML = clutter

            const spans = textAnimation1LeftRef.current.querySelectorAll("span");
            gsap.from(spans, {
                    opacity: 0,
                    x: -40, // Animate from left side
                    rotateZ: 45,
                    duration: 0.5,
                    delay: 0.2,
                    ease: "power2.out",
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: spans,
                        start: "top 80%",
                        end: "top 30%",
                        scrub: 2,
                    }
                });
            

            // Repeat for textAnimation2LeftRef
            if (textAnimation2LeftRef.current) {
                const text = textAnimation2LeftRef.current.innerText;
                const splittedText = text.split("");
                const size = splittedText.length;
                var clutter = "";
                splittedText.forEach((e, id) => {
                    clutter += `<span id="textAnim2LeftSpan${id}" style="z-index:${size - id}">${e}</span>`
                });
                textAnimation2LeftRef.current.innerHTML = clutter;
                const spans = textAnimation2LeftRef.current.querySelectorAll("span");
                gsap.from(spans, {
                    opacity: 0,
                    x: -40,
                    rotateZ: 45,
                    duration: 0.5,
                    delay: 0.2,
                    ease: "power2.out",
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: spans,
                        start: "top 80%",
                        end: "top 30%",
                        scrub: 2,
                    }
                });
            }

            // Repeat for textAnimation3LeftRef
            if (textAnimation3LeftRef.current) {
                const text = textAnimation3LeftRef.current.innerText;
                const splittedText = text.split("");
                const size = splittedText.length;
                var clutter = "";
                splittedText.forEach((e, id) => {
                    clutter += `<span id="textAnim3LeftSpan${id}" style="z-index:${size - id}">${e}</span>`
                });
                textAnimation3LeftRef.current.innerHTML = clutter;
                const spans = textAnimation3LeftRef.current.querySelectorAll("span");
                gsap.from(spans, {
                    opacity: 0,
                    x: -40,
                    rotateZ: 45,
                    duration: 0.5,
                    delay: 0.2,
                    ease: "power2.out",
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: spans,
                        start: "top 80%",
                        end: "top 30%",
                        scrub: 2,
                    }
                });
            }
            
            
        }


        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (headingref.current) {
                headingref.current.removeEventListener('click', handleClick);
            }
        };
    }, [showCanvas]);



    return (
        <>
            <span className='growing' ref={growingSpan}></span>
            <span className="textHoverElement" ref={textHoverElement}>
                <img ref={imgRef} src="./public/pepperA_32.png" alt="." />
            </span>

            <div className="canvas-container0">
                {showCanvas && data[0].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}

                <div className="navContainer" ref={navContainerRef}>
                    <div className="navbar" ref={navbarRef}>
                        <div className="logo">Thirtysixstudio</div>
                        <div className="mode">mode</div>
                        <div className="links">
                            <a href="#about">What we do</a>
                            <a href="#services">Who we are</a>
                            <a href="#portfolio">How we give back</a>
                            <a href="#contact">Talk to us</a>
                        </div>
                        <div className="sound">...</div>
                    </div>
                </div>


                <div className="content">
                    <div className="main">At Thirtysixstudio, we build digital assets and immersive experiences for purposeful brands.</div>
                    <div className="sub">We're a boutique production studio focused on design, animation, and technology, constantly rethinking what digital craft can do for present-day ads and campaigns.</div>
                    <div className="scroll">Scroll</div>
                </div>

                <div className="bigLogo" ref={headingref} onMouseEnter={() => {
                    gsap.to(textHoverElement.current, {
                        scale: 3,
                        // duration: 0.1,
                        opacity: 1,
                        // ease: "ease-out",
                    });
                    gsap.to(imgRef.current, {
                        scale: 1,
                        opacity: 1,
                        rotateZ: -30,
                        duration: 0.3,
                        ease: "power4.inOut",
                    });
                }}
                    onMouseLeave={() => {
                        gsap.to(textHoverElement.current, {
                            scale: 1,
                            // duration: 0.1,
                            opacity: 1,
                            // ease: "ease-out",
                        });
                        gsap.to(imgRef.current, {
                            scale: 0,
                            opacity: 0,
                            duration: 0.3,
                            ease: "power4.inOut",
                        });
                    }}>Thirtysixstudio</div>
            </div>
            {/* <hr ref={lineRef} /> */}


            <div className="canvas-container1">
                {showCanvas && data[1].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}

                <div className="container1-content">
                    <div className="left">01 -- WHAT WE DO</div>
                    <div className="right">
                        <div className="whatwedo">We aim to elevate digital production in the advertising space, bringing your ideas to life.</div>
                        <div className="whatwedo_sub1">As a contemporary studio, we use cutting-edge design practices and the latest technologies to deliver current digital work.</div>
                        <div className="whatwedo_sub2">Our commitment to innovation and simplicity, paired with our agile approach, ensures your journey with us is smooth and enjoyable from start to finish.</div>
                    </div>
                </div>
            </div>
            <hr ref={lineRef1} className='line1' />

            <div className="canvas-container2">
                {showCanvas && data[2].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />

                ))}

                <div className="textAnimation" ref={textAnimationRef}>
                    <div className="textAnimation1" ref={textAnimation1Ref}>
                        <div className="textAnimation1Left" ref={textAnimation1LeftRef}>Agile</div>
                        <div className="textAnimation1Right" ref={textAnimation1RightRef}>We live and breathe efficiency and are not limited by geography. Local to Amsterdam with hubs in London, Paris, Johannesburg, New York, and beyond, we curate the right team for each project and get moving swiftly.</div>
                    </div>
                    <div className="textAnimation2" ref={textAnimation2Ref}>
                        <div className="textAnimation2Left" ref={textAnimation2LeftRef}>Innovative</div>
                        <div className="textAnimation2Right" ref={textAnimation2RightRef}>
                            We use carefully crafted digital processes and new technology to ensure our initiatives run smoothly, allowing our lean and international team to focus on what matters and maximize momentum and opportunity.</div>
                    </div>
                    <div className="textAnimation3" ref={textAnimation3Ref}>
                        <div className="textAnimation3Left" ref={textAnimation3LeftRef}>Cultured</div>
                        <div className="textAnimation3Right" ref={textAnimation3RightRef}>
                            We are progressive and community-focused and don’t believe in maintaining the status quo or sticking to outdated ways. Our people reflect today’s realities and stay connected to culture.</div>
                    </div>
                </div>
            </div>
            <hr ref={lineRef2} className='line2' />

            <div className="canvas-container3">
                {showCanvas && data[3].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}

                <div className="rolesSection">
                    <div className="roleHeading" ref={roleHeadingRef}>ROLES OPEN</div>
                    <Role Details={"Project Managers"} showCanvas={showCanvas} />
                    <Role Details={"Digital Producers"} showCanvas={showCanvas} />
                    <Role Details={"Designers"} showCanvas={showCanvas} />
                    <Role Details={"Illustrators"} showCanvas={showCanvas} />
                    <Role Details={"Animators"} showCanvas={showCanvas} />
                    <Role Details={"3D Artists"} showCanvas={showCanvas} />
                    <Role Details={"Motion Designers"} showCanvas={showCanvas} />
                    <Role Details={"Developers and Coders"} showCanvas={showCanvas} />
                    <Role Details={"Creative Technologists"} showCanvas={showCanvas} />
                    <Role Details={"Sound Engineers"} showCanvas={showCanvas} />
                </div>

            </div>
            <hr ref={lineRef3} className='line3' />

            <div className="canvas-container4">
                {showCanvas && data[4].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}
            </div>

            {/* <div class="canvas-container5">
                {data[5].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}
            </div> */}

            {/* <div class="canvas-container6">
                {data[6].map((canvasItem, canvasIndex) => (
                    <Canvas details={canvasItem} />
                ))}
            </div> */}


        </>
    )
}

export default App


