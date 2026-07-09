import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageLoader } from '@/components/ui/PageLoader';

// Cada página vira seu próprio chunk, o carregamento inicial só baixa a Home.
const Home = lazy(() => import('@/pages/Home/Home').then((m) => ({ default: m.Home })));
const Search = lazy(() => import('@/pages/Search/Search').then((m) => ({ default: m.Search })));
const Experience = lazy(() =>
  import('@/pages/Experience/Experience').then((m) => ({ default: m.Experience }))
);
const Destination = lazy(() =>
  import('@/pages/Destination/Destination').then((m) => ({ default: m.Destination }))
);
const DestinationsList = lazy(() =>
  import('@/pages/Destination/DestinationsList').then((m) => ({ default: m.DestinationsList }))
);
const Category = lazy(() =>
  import('@/pages/Category/Category').then((m) => ({ default: m.Category }))
);
const CategoriesList = lazy(() =>
  import('@/pages/Category/CategoriesList').then((m) => ({ default: m.CategoriesList }))
);
const Collection = lazy(() =>
  import('@/pages/Collection/Collection').then((m) => ({ default: m.Collection }))
);
const CollectionsList = lazy(() =>
  import('@/pages/Collection/CollectionsList').then((m) => ({ default: m.CollectionsList }))
);
const Partnerships = lazy(() =>
  import('@/pages/Partnerships/Partnerships').then((m) => ({ default: m.Partnerships }))
);
const NotFound = lazy(() =>
  import('@/pages/NotFound/NotFound').then((m) => ({ default: m.NotFound }))
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/busca" element={<Search />} />
          <Route path="/experiencias/:slug" element={<Experience />} />
          <Route path="/destinos" element={<DestinationsList />} />
          <Route path="/destinos/:slug" element={<Destination />} />
          <Route path="/categorias" element={<CategoriesList />} />
          <Route path="/categorias/:slug" element={<Category />} />
          <Route path="/colecoes" element={<CollectionsList />} />
          <Route path="/colecoes/:slug" element={<Collection />} />
          <Route path="/parcerias" element={<Partnerships />} />
          {/* /planeje (Planejador de Viagens) fica para quando o roadmap opcional for confirmado */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
