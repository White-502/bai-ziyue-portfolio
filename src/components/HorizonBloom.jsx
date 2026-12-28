export default function HorizonBloom({ className = '' }) {
  return (
    <div className={`horizon-bloom ${className}`.trim()} aria-hidden="true">
      <div className="horizon-bloom__space" />
      <div className="horizon-bloom__stars" />
      <div className="horizon-bloom__rays horizon-bloom__rays--wide" />
      <div className="horizon-bloom__rays horizon-bloom__rays--fine" />
      <div className="horizon-bloom__sun" />
      <div className="horizon-bloom__haze" />
      <div className="horizon-bloom__planet" />
      <div className="horizon-bloom__bloom" />
    </div>
  )
}
