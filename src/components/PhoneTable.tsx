import React from "react";
import type { Phone } from "../App";


interface Props {
  phones: Phone[];
}

const PhoneTable: React.FC<Props> = ({ phones }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Phone</th>
          <th>Price</th>
          <th>RAM/Storage</th>
          <th>Condition</th>
          <th>Discount</th>
          <th>Rating</th>
          <th>Reviews</th>
          <th>EMI Options</th>
        </tr>
      </thead>
      <tbody>
        {phones.map((p, i) => (
          <tr key={i}>
            <td>
              {p.image ? (
                <img src={p.image} alt={p.name} width="60" />
              ) : (
                "No image"
              )}
            </td>
            <td>{p.name}</td>
            <td>{p.price}</td>
            <td>{p.ramStorage}</td>
            <td>{p.condition}</td>
            <td>{p.discount}</td>
            <td>{p.rating}</td>
            <td>{p.reviews}</td>
            <td>{p.emi}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PhoneTable;
