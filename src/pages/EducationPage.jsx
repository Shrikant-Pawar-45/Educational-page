import PageWrapper from '../components/common/PageWrapper';
import Hero from '../components/sections/Hero';
import SchoolsList from '../components/sections/SchoolsList';
import TopInstitutes from '../components/sections/TopInstitutes';
import TimelineSection from '../components/sections/TimelineSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';

const EducationPage = () => {
  return (
    <PageWrapper>
      <Hero />
      <SchoolsList />
      <TopInstitutes />
      <TimelineSection />
      <TestimonialsSection />
    </PageWrapper>
  );
};

export default EducationPage;
