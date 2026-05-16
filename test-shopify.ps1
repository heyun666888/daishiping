$token = "atkn_b3c9681043287c1cce32e8dd004ed1b194c77c3638db49f4a901be9643c689f1"
$domain = "ultione-2.myshopify.com"

$query = @"
query {
  shop {
    name
  }
}
"@

$body = @{
  query = $query
} | ConvertTo-Json

$headers = @{
  "Content-Type" = "application/json"
  "X-Shopify-Storefront-Access-Token" = $token
}

try {
  $response = Invoke-WebRequest -Uri "https://$domain/api/2024-01/graphql.json" -Method Post -Headers $headers -Body $body -TimeoutSec 20
  Write-Host "✅ Status: $($response.StatusCode)"
  Write-Host "Response:"
  Write-Host $response.Content
} catch {
  Write-Host "❌ Error: $($_.Exception.Message)"
  Write-Host "Status: $([int]$_.Exception.Response.StatusCode)"
  if ($_.Exception.Response) {
    $reader = [System.IO.StreamReader]::new($_.Exception.Response.GetResponseStream())
    $errBody = $reader.ReadToEnd()
    $reader.Close()
    Write-Host "Response body: $errBody"
  }
}