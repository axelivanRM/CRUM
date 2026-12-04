import Card from "@/components/ui/cards/Card";

export default function Ambulances() {
  return (
    <>
      <Card isSelected isClickable>
        <p>Ambulancia 1</p>
      </Card>
      <Card isClickable>
        <p>Ambulancia 2</p>
      </Card>
      <Card isClickable>
        <p>Ambulancia 3</p>
      </Card>
      <Card>
        <p>Ambulancia 4</p>
      </Card>
      <Card>
        <p>Ambulancia 5</p>
      </Card>
    </>
  );
}
