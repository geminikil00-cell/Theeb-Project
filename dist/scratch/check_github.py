import os
import urllib.request
import urllib.parse
import json

class CustomHTTPRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Parse the original and new URLs
        original_host = urllib.parse.urlparse(req.full_url).hostname
        new_host = urllib.parse.urlparse(newurl).hostname
        
        # Create a new Request object
        new_req = urllib.request.Request(
            newurl,
            headers={k: v for k, v in req.headers.items()}
        )
        
        # If redirecting to a different host (like S3), strip the Authorization header
        if original_host != new_host and 'Authorization' in new_req.headers:
            del new_req.headers['Authorization']
            
        return new_req

def run():
    cred_path = os.path.expanduser('~/.git-credentials')
    token = None
    if os.path.exists(cred_path):
        with open(cred_path, 'r', encoding='utf-8') as f:
            for line in f:
                if 'github.com' in line:
                    part = line.strip().split('@')[0].split('//')[-1]
                    if ':' in part:
                        token = part.split(':')[1]
                    else:
                        token = part
    
    if not token:
        print("GitHub token not found.")
        return
        
    # Build opener with custom redirect handler
    opener = urllib.request.build_opener(CustomHTTPRedirectHandler())
    urllib.request.install_opener(opener)
        
    failed_runs = [28605958712, 28605958888]
    for run_id in failed_runs:
        print(f"\n=================== LOGS FOR RUN {run_id} ===================")
        url = f'https://api.github.com/repos/geminikil00-cell/Theeb-Project/actions/runs/{run_id}/jobs'
        req = urllib.request.Request(
            url,
            headers={
                'Authorization': f'token {token}',
                'User-Agent': 'Python',
                'Accept': 'application/vnd.github.v3+json'
            }
        )
        try:
            with urllib.request.urlopen(req) as response:
                data = json.loads(response.read().decode())
                for job in data.get('jobs', []):
                    job_id = job['id']
                    print(f"Job ID: {job_id}, Name: {job['name']}")
                    
                    # Fetch logs
                    log_url = f'https://api.github.com/repos/geminikil00-cell/Theeb-Project/actions/jobs/{job_id}/logs'
                    log_req = urllib.request.Request(
                        log_url,
                        headers={
                            'Authorization': f'token {token}',
                            'User-Agent': 'Python'
                        }
                    )
                    try:
                        with urllib.request.urlopen(log_req) as log_res:
                            logs = log_res.read().decode('utf-8', errors='ignore')
                            lines = logs.split('\n')
                            print("Last 40 lines of logs:")
                            # Print lines that look like errors, or just the last 40 lines
                            for line in lines[-40:]:
                                print(line)
                    except Exception as e_log:
                        print("Error fetching log content:", e_log)
        except Exception as e:
            print(f"Error fetching jobs for run {run_id}:", e)

if __name__ == '__main__':
    run()
