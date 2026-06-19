/**
 * ValueProps Component
 *
 * Displays three value proposition cards (shipping, returns, materials).
 *
 * LEARNING GOALS:
 *  - Importing data from a separate file
 *  - Rendering a list from an array of objects
 *  - Using .map() with destructuring
 *
 * DATA: Import { valueProps } from '../data/products'
 *   Each item has: { icon, title, body }
 *
 * CSS CLASSES: "value-props", "value-prop", "value-prop-icon",
 *   "value-prop-title", "value-prop-body"
 */

// TODO (Step 1): Import the valueProps array from the data file
//   import { valueProps } from '../data/products';

// TODO (Step 2): Create the ValueProps component
//   Return a <div className="value-props">

// TODO (Step 3): Inside the div, map over the valueProps array
//   {valueProps.map((prop) => (
//     <div key={prop.title} className="value-prop">
//       <div className="value-prop-icon">
//         <i className={prop.icon}></i>    ← Dynamic className from data!
//       </div>
//       <div>
//         <div className="value-prop-title">{prop.title}</div>
//         <div className="value-prop-body">{prop.body}</div>
//       </div>
//     </div>
//   ))}

function ValueProps() {
  return (
    <div className="value-props">
      <p>TODO: Import valueProps data and render value proposition cards</p>
    </div>
  );
}

export default ValueProps;
