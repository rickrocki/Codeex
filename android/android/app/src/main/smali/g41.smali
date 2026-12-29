.class public final Lg41;
.super Llv2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:Lt41;

.field public final synthetic f:Lh41;

.field public final synthetic g:Ljava/util/List;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lt41;Lh41;Ljava/util/List;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lg41;->e:Lt41;

    .line 2
    .line 3
    iput-object p3, p0, Lg41;->f:Lh41;

    .line 4
    .line 5
    iput-object p4, p0, Lg41;->g:Ljava/util/List;

    .line 6
    .line 7
    const/4 p2, 0x1

    .line 8
    invoke-direct {p0, p1, p2}, Llv2;-><init>(Ljava/lang/String;Z)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final a()J
    .locals 4

    .line 1
    :try_start_0
    iget-object v0, p0, Lg41;->f:Lh41;

    .line 2
    .line 3
    iget-object v0, v0, Lh41;->X:Lm41;

    .line 4
    .line 5
    iget-object v0, v0, Lm41;->W:Le41;

    .line 6
    .line 7
    iget-object v1, p0, Lg41;->e:Lt41;

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Le41;->b(Lt41;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :catch_0
    move-exception v0

    .line 14
    sget-object v1, Lx22;->a:Lx22;

    .line 15
    .line 16
    sget-object v1, Lx22;->a:Lx22;

    .line 17
    .line 18
    new-instance v2, Ljava/lang/StringBuilder;

    .line 19
    .line 20
    const-string v3, "Http2Connection.Listener failure for "

    .line 21
    .line 22
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object v3, p0, Lg41;->f:Lh41;

    .line 26
    .line 27
    iget-object v3, v3, Lh41;->X:Lm41;

    .line 28
    .line 29
    iget-object v3, v3, Lm41;->Y:Ljava/lang/String;

    .line 30
    .line 31
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    const/4 v1, 0x4

    .line 42
    invoke-static {v2, v1, v0}, Lx22;->i(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 43
    .line 44
    .line 45
    :try_start_1
    iget-object p0, p0, Lg41;->e:Lt41;

    .line 46
    .line 47
    const/4 v1, 0x2

    .line 48
    invoke-virtual {p0, v1, v0}, Lt41;->c(ILjava/io/IOException;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 49
    .line 50
    .line 51
    :catch_1
    :goto_0
    const-wide/16 v0, -0x1

    .line 52
    .line 53
    return-wide v0
.end method
