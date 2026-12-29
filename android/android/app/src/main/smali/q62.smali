.class public final Lq62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp53;


# static fields
.field public static final g:Ljava/util/LinkedHashMap;


# instance fields
.field public final a:Lr53;

.field public final b:Lxt2;

.field public final c:Lxt2;

.field public final d:Lxt2;

.field public final e:Lxt2;

.field public final f:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lq62;->g:Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lr53;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lq62;->a:Lr53;

    .line 5
    .line 6
    new-instance p1, Lo62;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    invoke-direct {p1, p0, v0}, Lo62;-><init>(Lq62;B)V

    .line 10
    .line 11
    .line 12
    new-instance v0, Lxt2;

    .line 13
    .line 14
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lq62;->b:Lxt2;

    .line 18
    .line 19
    new-instance p1, Lo62;

    .line 20
    .line 21
    const/4 v0, 0x1

    .line 22
    invoke-direct {p1, p0, v0}, Lo62;-><init>(Lq62;B)V

    .line 23
    .line 24
    .line 25
    new-instance v0, Lxt2;

    .line 26
    .line 27
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lq62;->c:Lxt2;

    .line 31
    .line 32
    new-instance p1, Lo62;

    .line 33
    .line 34
    const/4 v0, 0x2

    .line 35
    invoke-direct {p1, p0, v0}, Lo62;-><init>(Lq62;B)V

    .line 36
    .line 37
    .line 38
    new-instance v0, Lxt2;

    .line 39
    .line 40
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Lq62;->d:Lxt2;

    .line 44
    .line 45
    new-instance p1, Lo62;

    .line 46
    .line 47
    const/4 v0, 0x3

    .line 48
    invoke-direct {p1, p0, v0}, Lo62;-><init>(Lq62;B)V

    .line 49
    .line 50
    .line 51
    new-instance v0, Lxt2;

    .line 52
    .line 53
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 54
    .line 55
    .line 56
    iput-object v0, p0, Lq62;->e:Lxt2;

    .line 57
    .line 58
    new-instance p1, Lo62;

    .line 59
    .line 60
    const/4 v0, 0x4

    .line 61
    invoke-direct {p1, p0, v0}, Lo62;-><init>(Lq62;B)V

    .line 62
    .line 63
    .line 64
    new-instance v0, Lxt2;

    .line 65
    .line 66
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 67
    .line 68
    .line 69
    iput-object v0, p0, Lq62;->f:Lxt2;

    .line 70
    .line 71
    return-void
.end method


# virtual methods
.method public final b()Lp62;
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->b:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lp62;

    .line 8
    .line 9
    return-object p0
.end method

.method public final c()I
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->a:Lr53;

    .line 2
    .line 3
    iget-object p0, p0, Lr53;->c:Landroid/media/MediaCodecInfo$VideoCapabilities;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/MediaCodecInfo$VideoCapabilities;->getWidthAlignment()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final d()Landroid/util/Range;
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->a:Lr53;

    .line 2
    .line 3
    invoke-virtual {p0}, Lr53;->d()Landroid/util/Range;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final f()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final i(I)Landroid/util/Range;
    .locals 3

    .line 1
    :try_start_0
    iget-object v0, p0, Lq62;->a:Lr53;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lr53;->i(I)Landroid/util/Range;

    .line 4
    .line 5
    .line 6
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    return-object p0

    .line 8
    :catch_0
    move-exception v0

    .line 9
    invoke-virtual {p0}, Lq62;->b()Lp62;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    iget-object v1, v1, Lp62;->a:Ljava/util/LinkedHashSet;

    .line 16
    .line 17
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-nez v2, :cond_1

    .line 22
    .line 23
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    :cond_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_1

    .line 32
    .line 33
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    check-cast v2, Landroid/util/Size;

    .line 38
    .line 39
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-ne v2, p1, :cond_0

    .line 44
    .line 45
    iget-object p0, p0, Lq62;->e:Lxt2;

    .line 46
    .line 47
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    check-cast p0, Landroid/util/Range;

    .line 55
    .line 56
    return-object p0

    .line 57
    :cond_1
    throw v0
.end method

.method public final j(I)Landroid/util/Range;
    .locals 3

    .line 1
    :try_start_0
    iget-object v0, p0, Lq62;->a:Lr53;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lr53;->j(I)Landroid/util/Range;

    .line 4
    .line 5
    .line 6
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    return-object p0

    .line 8
    :catch_0
    move-exception v0

    .line 9
    invoke-virtual {p0}, Lq62;->b()Lp62;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    iget-object v1, v1, Lp62;->a:Ljava/util/LinkedHashSet;

    .line 16
    .line 17
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-nez v2, :cond_1

    .line 22
    .line 23
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    :cond_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_1

    .line 32
    .line 33
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    check-cast v2, Landroid/util/Size;

    .line 38
    .line 39
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-ne v2, p1, :cond_0

    .line 44
    .line 45
    iget-object p0, p0, Lq62;->f:Lxt2;

    .line 46
    .line 47
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    check-cast p0, Landroid/util/Range;

    .line 55
    .line 56
    return-object p0

    .line 57
    :cond_1
    throw v0
.end method

.method public final k()I
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->a:Lr53;

    .line 2
    .line 3
    iget-object p0, p0, Lr53;->c:Landroid/media/MediaCodecInfo$VideoCapabilities;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/MediaCodecInfo$VideoCapabilities;->getHeightAlignment()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final l()Landroid/util/Range;
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->e:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/util/Range;

    .line 11
    .line 12
    return-object p0
.end method

.method public final m(II)Z
    .locals 3

    .line 1
    invoke-virtual {p0}, Lq62;->b()Lp62;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object v0, v0, Lp62;->a:Ljava/util/LinkedHashSet;

    .line 9
    .line 10
    new-instance v2, Landroid/util/Size;

    .line 11
    .line 12
    invoke-direct {v2, p1, p2}, Landroid/util/Size;-><init>(II)V

    .line 13
    .line 14
    .line 15
    invoke-interface {v0, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move v0, v1

    .line 21
    :goto_0
    if-nez v0, :cond_1

    .line 22
    .line 23
    iget-object p0, p0, Lq62;->a:Lr53;

    .line 24
    .line 25
    iget-object p0, p0, Lr53;->c:Landroid/media/MediaCodecInfo$VideoCapabilities;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Landroid/media/MediaCodecInfo$VideoCapabilities;->isSizeSupported(II)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-nez p0, :cond_1

    .line 32
    .line 33
    return v1

    .line 34
    :cond_1
    const/4 p0, 0x1

    .line 35
    return p0
.end method

.method public final n()Landroid/util/Range;
    .locals 0

    .line 1
    iget-object p0, p0, Lq62;->f:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/util/Range;

    .line 11
    .line 12
    return-object p0
.end method
