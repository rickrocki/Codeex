.class public final Lhr0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/AutoCloseable;


# direct methods
.method public constructor <init>(Ljava/io/File;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lhr0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/io/FileOutputStream;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lhr0;->X:Ljava/lang/Object;

    .line 13
    .line 14
    :try_start_0
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-virtual {p1}, Ljava/nio/channels/FileChannel;->lock()Ljava/nio/channels/FileLock;

    .line 19
    .line 20
    .line 21
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 25
    .line 26
    .line 27
    :cond_0
    iput-object p1, p0, Lhr0;->Y:Ljava/lang/AutoCloseable;

    .line 28
    .line 29
    return-void

    .line 30
    :catchall_0
    move-exception p1

    .line 31
    iget-object p0, p0, Lhr0;->X:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Ljava/io/FileOutputStream;

    .line 34
    .line 35
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V

    .line 36
    .line 37
    .line 38
    throw p1
.end method

.method public constructor <init>(Lv13;Ljava/io/InputStream;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lhr0;->W:B

    .line 39
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    iput-object p1, p0, Lhr0;->X:Ljava/lang/Object;

    .line 41
    iput-object p2, p0, Lhr0;->Y:Ljava/lang/AutoCloseable;

    return-void
.end method


# virtual methods
.method public final close()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lhr0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lhr0;->Y:Ljava/lang/AutoCloseable;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast v1, Ljava/io/InputStream;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    iget-object p0, p0, Lhr0;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Ljava/io/FileOutputStream;

    .line 17
    .line 18
    :try_start_0
    check-cast v1, Ljava/nio/channels/FileLock;

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {v1}, Ljava/nio/channels/FileLock;->release()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    :cond_0
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :catchall_0
    move-exception v0

    .line 30
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V

    .line 31
    .line 32
    .line 33
    throw v0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
