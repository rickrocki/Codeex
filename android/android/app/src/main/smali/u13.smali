.class public final Lu13;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Z

.field public final synthetic X:Ljava/io/File;

.field public final synthetic Y:Lhr0;

.field public final synthetic Z:Lw13;


# direct methods
.method public constructor <init>(Lw13;ZLjava/io/File;Lhr0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lu13;->Z:Lw13;

    .line 5
    .line 6
    iput-boolean p2, p0, Lu13;->W:Z

    .line 7
    .line 8
    iput-object p3, p0, Lu13;->X:Ljava/io/File;

    .line 9
    .line 10
    iput-object p4, p0, Lu13;->Y:Lhr0;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 7

    .line 1
    iget-object v0, p0, Lu13;->Z:Lw13;

    .line 2
    .line 3
    iget-object v0, v0, Lkf0;->a:Ljava/io/File;

    .line 4
    .line 5
    const-string v1, "starting syncer worker"

    .line 6
    .line 7
    const-string v2, "fb-UnpackingSoSource"

    .line 8
    .line 9
    invoke-static {v2, v1}, Lxi3;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    iget-object v1, p0, Lu13;->Y:Lhr0;

    .line 13
    .line 14
    const-string v3, " (from syncer thread)"

    .line 15
    .line 16
    iget-boolean v4, p0, Lu13;->W:Z

    .line 17
    .line 18
    const-string v5, "releasing dso store lock for "

    .line 19
    .line 20
    if-eqz v4, :cond_0

    .line 21
    .line 22
    :try_start_0
    invoke-static {v0}, Lzt2;->c(Ljava/io/File;)V

    .line 23
    .line 24
    .line 25
    :cond_0
    iget-object p0, p0, Lu13;->X:Ljava/io/File;

    .line 26
    .line 27
    const/4 v6, 0x1

    .line 28
    invoke-static {p0, v6, v4}, Lw13;->i(Ljava/io/File;BZ)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    .line 31
    :try_start_1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    invoke-direct {p0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-static {v2, p0}, Lxi3;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v1}, Lhr0;->close()V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :catchall_0
    move-exception p0

    .line 54
    new-instance v4, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    invoke-static {v2, v0}, Lxi3;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v1}, Lhr0;->close()V

    .line 73
    .line 74
    .line 75
    throw p0
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 76
    :catch_0
    move-exception p0

    .line 77
    invoke-static {p0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 78
    .line 79
    .line 80
    return-void
.end method
