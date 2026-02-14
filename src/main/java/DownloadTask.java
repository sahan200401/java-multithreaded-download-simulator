public class DownloadTask implements Runnable {

    private String fileName;
    private int fileSize; // in MB

    public DownloadTask(String fileName, int fileSize) {
        this.fileName = fileName;
        this.fileSize = fileSize;
    }

    @Override
    public void run() {

        System.out.println(fileName + " started downloading...");

        int downloaded = 0;

        while (downloaded < fileSize) {

            downloaded += 10; // Download 10MB each step

            if (downloaded > fileSize) {
                downloaded = fileSize;
            }

            int progress = (downloaded * 100) / fileSize;
            System.out.println(fileName + " : " + progress + "%");

            try {
                Thread.sleep(500); // wait 0.5 seconds
            } catch (InterruptedException e) {
                System.out.println("Download interrupted");
            }
        }

        System.out.println(fileName + " Download Completed!");
    }
}
