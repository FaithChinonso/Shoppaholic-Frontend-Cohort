import { valueProps } from '../data/products';

function ValueProps() {
  return (
    <div className="value-props">
      {valueProps.map((prop) => (
        <div key={prop.title} className="value-prop">
          <div className="value-prop-icon">
            <i className={prop.icon}></i>
          </div>
          <div>
            <div className="value-prop-title">{prop.title}</div>
            <div className="value-prop-body">{prop.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ValueProps;
