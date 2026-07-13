/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CorePositioning from './components/CorePositioning';
import TraditionalBusiness from './components/TraditionalBusiness';
import Cases from './components/Cases';
import Platform from './components/Platform';
import DigitalHuman from './components/DigitalHuman';
import SmartLinkage from './components/SmartLinkage';
import ServiceProcess from './components/ServiceProcess';
import Qualifications from './components/Qualifications';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <CorePositioning />
        <TraditionalBusiness />
        <Cases />
        <Platform />
        <DigitalHuman />
        <SmartLinkage />
        <ServiceProcess />
        <Qualifications />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
