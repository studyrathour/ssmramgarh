import os
import ftplib
import traceback

FTP_HOST = "ftpupload.net"
FTP_USER = "if0_41386054"
FTP_PASS = "1UhaKvJpQS"
FTP_PORT = 21

LOCAL_DIR = "./nextjs-school-site/out"
REMOTE_DIR = "/htdocs"

def upload_directory(ftp, local_dir, remote_dir):
    try:
        ftp.cwd(remote_dir)
    except ftplib.error_perm:
        try:
            ftp.mkd(remote_dir)
            ftp.cwd(remote_dir)
        except Exception as e:
            print(f"Failed to create directory {remote_dir}: {e}")
            return

    for item in os.listdir(local_dir):
        local_path = os.path.join(local_dir, item)
        remote_path = f"{remote_dir}/{item}"

        if os.path.isfile(local_path):
            try:
                with open(local_path, "rb") as file:
                    print(f"Uploading {local_path} to {remote_path}...")
                    ftp.storbinary(f"STOR {item}", file)
            except Exception as e:
                print(f"Failed to upload {local_path}: {e}")
        elif os.path.isdir(local_path):
            print(f"Creating directory {remote_path}...")
            upload_directory(ftp, local_path, remote_path)
            # go back to the parent directory after returning from recursion
            ftp.cwd(remote_dir)

def main():
    try:
        print(f"Connecting to {FTP_HOST}...")
        ftp = ftplib.FTP()
        ftp.connect(FTP_HOST, FTP_PORT)
        ftp.login(FTP_USER, FTP_PASS)
        print("Logged in successfully.")

        upload_directory(ftp, LOCAL_DIR, REMOTE_DIR)

        ftp.quit()
        print("Deployment successful.")
    except Exception as e:
        print(f"Deployment failed: {e}")
        traceback.print_exc()

if __name__ == "__main__":
    main()
