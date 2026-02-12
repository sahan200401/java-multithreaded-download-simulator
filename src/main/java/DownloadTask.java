public class DownloadTask implements Runnable{
    private String fileName;
    private int fileSize;
    private boolean paused;
    private  int download;
    private boolean finished;

    public DownloadTask(String fileName, int fileSize, boolean paused, int download, boolean finished) {
        this.fileName = fileName;
        this.fileSize = fileSize;
        this.paused = false;
        this.download = 0;
        this.finished = false;
    }


    @Override
    public void run() {
        System.out.println("file start downloading........." + fileName);

        while( download < fileSize && !Thread.currentThread().isInterrupted()){
            synchronized(this){
                while(paused){}
            }
        }
    }
}
