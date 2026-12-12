// client/src/components/ProductCard.jsx
import './ProductCard.css';

export default function ProductCard({ product, onSelectProduct, onAddToBag }) {
  const isComingSoon = Boolean(product.isComingSoon);
  const coverImage = product.gallery?.[0]?.src;

  return (
    <article className={`norie-product-card ${isComingSoon ? 'is-coming-soon' : ''}`}>
      <div>
        {/* Product Photo (Blurred if Coming Soon) */}
        <div
          onClick={() => !isComingSoon && onSelectProduct && onSelectProduct(product)}
          className={`norie-product-media ${isComingSoon ? 'is-blurred' : 'cursor-pointer'}`}
        >
          <img src={coverImage} alt={product.name} />

          {isComingSoon ? (
            <div className="norie-coming-soon-overlay">
              <span className="norie-coming-soon-pill">Coming Soon</span>
              <span className="norie-coming-soon-sub">Formulation in progress</span>
            </div>
          ) : (
            <>
              {product.badgeLabel && (
                <span className="norie-product-badge-top">{product.badgeLabel}</span>
              )}
              {product.keyIngredientTags?.length > 0 && (
                <div className="norie-product-tags">
                  {product.keyIngredientTags.map((tag) => (
                    <span key={tag} className="norie-product-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Product Info */}
        <div className="norie-product-body mt-4">
          <span className="norie-product-meta">
            {product.category} • {product.fitLabel}
          </span>
          <h3 className="norie-product-name">{product.name}</h3>
          <p className="norie-product-desc">{product.shortSummary}</p>
        </div>
      </div>

      {/* Footer: Price & Actions for Live Products vs. Coming Soon Notice */}
      <div className="norie-product-footer">
        {isComingSoon ? (
          <div className="norie-coming-soon-footer">Coming Soon • Details &amp; Pricing TBA</div>
        ) : (
          <>
            <div>
              <span className="norie-product-price">₹{product.price}</span>
              <span className="block text-[11px] text-[#78C2D4]">{product.quantity}</span>
            </div>

            <div className="norie-product-actions">
              <button
                type="button"
                onClick={() => onSelectProduct && onSelectProduct(product)}
                className="norie-product-view-btn"
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => onAddToBag && onAddToBag(product)}
                className="norie-product-bag-btn"
              >
                Add to Bag
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}