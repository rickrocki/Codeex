.class public final Lmk;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Li62;

.field public final synthetic d:Lnk;


# direct methods
.method public constructor <init>(Lnk;Ly50;Li62;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lmk;->d:Lnk;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 4
    .line 5
    .line 6
    iput-object p3, p0, Lmk;->c:Li62;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final d(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object p1, p0, Lmk;->d:Lnk;

    .line 2
    .line 3
    iget-object p1, p1, Lnk;->c:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p1, Lex2;

    .line 6
    .line 7
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 8
    .line 9
    iget-object p0, p0, Lmk;->c:Li62;

    .line 10
    .line 11
    invoke-virtual {p1, v0, p0}, Lex2;->a(Ly50;Li62;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 6

    .line 1
    check-cast p2, Ldl0;

    .line 2
    .line 3
    iget-object v0, p0, Lmk;->c:Li62;

    .line 4
    .line 5
    move-object v1, v0

    .line 6
    check-cast v1, Lth;

    .line 7
    .line 8
    iget-object v1, v1, Lth;->a:Lld1;

    .line 9
    .line 10
    and-int/lit8 v2, p1, 0x1

    .line 11
    .line 12
    const/4 v3, 0x1

    .line 13
    if-eq v2, v3, :cond_0

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    :cond_0
    invoke-virtual {v1}, Lld1;->getResizeOptions()Lce2;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-static {p2, v2}, Lqy3;->c(Ldl0;Lce2;)Z

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    iget-object v4, p0, Lqd0;->b:Ly50;

    .line 25
    .line 26
    if-eqz p2, :cond_3

    .line 27
    .line 28
    if-nez v2, :cond_1

    .line 29
    .line 30
    invoke-virtual {v1}, Lld1;->getLocalThumbnailPreviewsEnabled()Z

    .line 31
    .line 32
    .line 33
    move-result v5

    .line 34
    if-eqz v5, :cond_3

    .line 35
    .line 36
    :cond_1
    if-eqz v3, :cond_2

    .line 37
    .line 38
    if-eqz v2, :cond_2

    .line 39
    .line 40
    move-object v5, v4

    .line 41
    check-cast v5, Ldh;

    .line 42
    .line 43
    invoke-virtual {v5, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_2
    and-int/lit8 p1, p1, -0x2

    .line 48
    .line 49
    move-object v5, v4

    .line 50
    check-cast v5, Ldh;

    .line 51
    .line 52
    invoke-virtual {v5, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    :cond_3
    :goto_0
    if-eqz v3, :cond_4

    .line 56
    .line 57
    if-nez v2, :cond_4

    .line 58
    .line 59
    invoke-virtual {v1}, Lld1;->getLoadThumbnailOnlyForAndroidSdkAboveQ()Z

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    if-nez p1, :cond_4

    .line 64
    .line 65
    invoke-static {p2}, Ldl0;->e(Ldl0;)V

    .line 66
    .line 67
    .line 68
    iget-object p0, p0, Lmk;->d:Lnk;

    .line 69
    .line 70
    iget-object p0, p0, Lnk;->c:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast p0, Lex2;

    .line 73
    .line 74
    invoke-virtual {p0, v4, v0}, Lex2;->a(Ly50;Li62;)V

    .line 75
    .line 76
    .line 77
    :cond_4
    return-void
.end method
