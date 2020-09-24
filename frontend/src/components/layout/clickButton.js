import React from "react";
import { Icon } from "@iconify/react";

class ClickButton extends React.Component {

    render() {
        return (
          <div>
            <button
              onClick={() => this.props.onClick()}
            >
            <i className="icon">
              <Icon icon={this.props.icon} width="100%" height="100%" />
            </i>
            <span>{this.props.text}</span>
            </button>
          </div>
        );
    }


}


export default ClickButton;
