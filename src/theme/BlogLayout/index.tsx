import Link from "@docusaurus/Link";
import OriginalBlogLayout from "@theme-original/BlogLayout";
import { useLocation } from "@docusaurus/router";
import type { Props } from "@theme/BlogLayout";

export default function BlogLayout(props: Props) {
  const { pathname } = useLocation();
  const isPostsList = /^\/nouveautes(?:\/page\/\d+)?\/?$/.test(pathname);
  const isFirstPage = /^\/nouveautes\/?$/.test(pathname);

  return (
    <OriginalBlogLayout {...props}>
      {isPostsList && (
        <header className="margin-bottom--lg">
          <h1>Les nouveautés Artiforce</h1>
          <p>Retrouvez les fonctionnalités, améliorations et corrections d’Artiforce. Chaque article précise quand les changements ont été disponibles et comment y accéder.</p>
          {isFirstPage && (
            <nav aria-label="Parcourir les nouveautés" className="changelog-links">
              <Link to="/nouveautes/archive">Toutes les publications</Link>
              <Link to="/nouveautes/tags/nouveautes">Nouvelles fonctionnalités</Link>
              <Link to="/nouveautes/tags/ameliorations">Améliorations</Link>
              <Link to="/nouveautes/tags/corrections">Corrections</Link>
            </nav>
          )}
        </header>
      )}
      {props.children}
    </OriginalBlogLayout>
  );
}
