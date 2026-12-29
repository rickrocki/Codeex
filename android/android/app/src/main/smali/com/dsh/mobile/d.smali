.class public final synthetic Lcom/dsh/mobile/d;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/DownloaderModule$Job;

.field public final synthetic X:Lcom/dsh/mobile/DownloaderModule;

.field public final synthetic Y:J


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/d;->W:Lcom/dsh/mobile/DownloaderModule$Job;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/d;->X:Lcom/dsh/mobile/DownloaderModule;

    .line 7
    .line 8
    iput-wide p3, p0, Lcom/dsh/mobile/d;->Y:J

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/d;->X:Lcom/dsh/mobile/DownloaderModule;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/d;->Y:J

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/d;->W:Lcom/dsh/mobile/DownloaderModule$Job;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, v2}, Lcom/dsh/mobile/DownloaderModule;->b(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
