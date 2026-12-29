.class public final Lh41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final W:Lp41;

.field public final synthetic X:Lm41;


# direct methods
.method public constructor <init>(Lm41;Lp41;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh41;->X:Lm41;

    .line 5
    .line 6
    iput-object p2, p0, Lh41;->W:Lp41;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 5

    .line 1
    iget-object v0, p0, Lh41;->X:Lm41;

    .line 2
    .line 3
    iget-object v1, p0, Lh41;->W:Lp41;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    :try_start_0
    invoke-virtual {v1, v2, p0}, Lp41;->d(ZLh41;)Z

    .line 8
    .line 9
    .line 10
    move-result v4

    .line 11
    if-eqz v4, :cond_1

    .line 12
    .line 13
    :cond_0
    const/4 v4, 0x0

    .line 14
    invoke-virtual {v1, v4, p0}, Lp41;->d(ZLh41;)Z

    .line 15
    .line 16
    .line 17
    move-result v4
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    if-nez v4, :cond_0

    .line 19
    .line 20
    const/16 p0, 0x9

    .line 21
    .line 22
    invoke-virtual {v0, v2, p0, v3}, Lm41;->d(IILjava/io/IOException;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    invoke-static {v1}, Lh43;->c(Ljava/io/Closeable;)V

    .line 26
    .line 27
    .line 28
    goto :goto_1

    .line 29
    :cond_1
    :try_start_1
    new-instance p0, Ljava/io/IOException;

    .line 30
    .line 31
    const-string v2, "Required SETTINGS preface not received"

    .line 32
    .line 33
    invoke-direct {p0, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    throw p0
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    const/4 v2, 0x3

    .line 39
    invoke-virtual {v0, v2, v2, v3}, Lm41;->d(IILjava/io/IOException;)V

    .line 40
    .line 41
    .line 42
    invoke-static {v1}, Lh43;->c(Ljava/io/Closeable;)V

    .line 43
    .line 44
    .line 45
    throw p0

    .line 46
    :catch_0
    move-exception p0

    .line 47
    const/4 v2, 0x2

    .line 48
    invoke-virtual {v0, v2, v2, p0}, Lm41;->d(IILjava/io/IOException;)V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 53
    .line 54
    return-object p0
.end method
