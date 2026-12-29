.class public final Las2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ldt;

.field public final b:I

.field public final c:I

.field public final d:Landroid/util/Rational;

.field public final e:Lbs2;


# direct methods
.method public constructor <init>(Ldt;Landroid/util/Size;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Las2;->a:Ldt;

    .line 5
    .line 6
    invoke-interface {p1}, Lzs;->l()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iput v0, p0, Las2;->b:I

    .line 11
    .line 12
    invoke-interface {p1}, Lzs;->W()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iput v0, p0, Las2;->c:I

    .line 17
    .line 18
    if-eqz p2, :cond_0

    .line 19
    .line 20
    new-instance v0, Landroid/util/Rational;

    .line 21
    .line 22
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    invoke-direct {v0, v1, p2}, Landroid/util/Rational;-><init>(II)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    const/16 p2, 0x100

    .line 35
    .line 36
    invoke-interface {p1, p2}, Ldt;->u0(I)Ljava/util/List;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    if-eqz v0, :cond_1

    .line 45
    .line 46
    const/4 p2, 0x0

    .line 47
    move-object v0, p2

    .line 48
    goto :goto_0

    .line 49
    :cond_1
    new-instance v0, Lo30;

    .line 50
    .line 51
    const/4 v1, 0x0

    .line 52
    invoke-direct {v0, v1}, Lo30;-><init>(Z)V

    .line 53
    .line 54
    .line 55
    invoke-static {p2, v0}, Ljava/util/Collections;->max(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    check-cast p2, Landroid/util/Size;

    .line 60
    .line 61
    new-instance v0, Landroid/util/Rational;

    .line 62
    .line 63
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 68
    .line 69
    .line 70
    move-result p2

    .line 71
    invoke-direct {v0, v1, p2}, Landroid/util/Rational;-><init>(II)V

    .line 72
    .line 73
    .line 74
    :goto_0
    iput-object v0, p0, Las2;->d:Landroid/util/Rational;

    .line 75
    .line 76
    new-instance p2, Lbs2;

    .line 77
    .line 78
    invoke-direct {p2, p1, v0}, Lbs2;-><init>(Ldt;Landroid/util/Rational;)V

    .line 79
    .line 80
    .line 81
    iput-object p2, p0, Las2;->e:Lbs2;

    .line 82
    .line 83
    return-void
.end method

.method public static a(Ljava/util/ArrayList;)Ljava/util/ArrayList;
    .locals 10

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Llb;->a:Landroid/util/Rational;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    sget-object v1, Llb;->c:Landroid/util/Rational;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const/4 v2, 0x0

    .line 21
    move v3, v2

    .line 22
    :cond_0
    :goto_0
    if-ge v3, v1, :cond_3

    .line 23
    .line 24
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    add-int/lit8 v3, v3, 0x1

    .line 29
    .line 30
    check-cast v4, Landroid/util/Size;

    .line 31
    .line 32
    new-instance v5, Landroid/util/Rational;

    .line 33
    .line 34
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 35
    .line 36
    .line 37
    move-result v6

    .line 38
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 39
    .line 40
    .line 41
    move-result v7

    .line 42
    invoke-direct {v5, v6, v7}, Landroid/util/Rational;-><init>(II)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v6

    .line 49
    if-nez v6, :cond_0

    .line 50
    .line 51
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    move v7, v2

    .line 56
    :cond_1
    if-ge v7, v6, :cond_2

    .line 57
    .line 58
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    add-int/lit8 v7, v7, 0x1

    .line 63
    .line 64
    check-cast v8, Landroid/util/Rational;

    .line 65
    .line 66
    sget-object v9, Ldn2;->c:Landroid/util/Size;

    .line 67
    .line 68
    invoke-static {v4, v8, v9}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 69
    .line 70
    .line 71
    move-result v8

    .line 72
    if-eqz v8, :cond_1

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_2
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_3
    return-object v0
.end method

.method public static c(IZ)Landroid/util/Rational;
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    if-eq p0, v0, :cond_2

    .line 3
    .line 4
    if-eqz p0, :cond_2

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    new-instance p1, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v0, "Undefined target aspect ratio: "

    .line 12
    .line 13
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    const-string p1, "SupportedOutputSizesCollector"

    .line 24
    .line 25
    invoke-static {p1, p0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return-object p0

    .line 30
    :cond_0
    if-eqz p1, :cond_1

    .line 31
    .line 32
    sget-object p0, Llb;->c:Landroid/util/Rational;

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_1
    sget-object p0, Llb;->d:Landroid/util/Rational;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_2
    if-eqz p1, :cond_3

    .line 39
    .line 40
    sget-object p0, Llb;->a:Landroid/util/Rational;

    .line 41
    .line 42
    return-object p0

    .line 43
    :cond_3
    sget-object p0, Llb;->b:Landroid/util/Rational;

    .line 44
    .line 45
    return-object p0
.end method

.method public static d(Ljava/util/ArrayList;)Ljava/util/HashMap;
    .locals 7

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-static {p0}, Las2;->a(Ljava/util/ArrayList;)Ljava/util/ArrayList;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x0

    .line 15
    move v4, v3

    .line 16
    :goto_0
    if-ge v4, v2, :cond_0

    .line 17
    .line 18
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    add-int/lit8 v4, v4, 0x1

    .line 23
    .line 24
    check-cast v5, Landroid/util/Rational;

    .line 25
    .line 26
    new-instance v6, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v5, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    :cond_1
    if-ge v3, v1, :cond_3

    .line 40
    .line 41
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    add-int/lit8 v3, v3, 0x1

    .line 46
    .line 47
    check-cast v2, Landroid/util/Size;

    .line 48
    .line 49
    invoke-virtual {v0}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 54
    .line 55
    .line 56
    move-result-object v4

    .line 57
    :cond_2
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v5

    .line 61
    if-eqz v5, :cond_1

    .line 62
    .line 63
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    check-cast v5, Landroid/util/Rational;

    .line 68
    .line 69
    sget-object v6, Ldn2;->c:Landroid/util/Size;

    .line 70
    .line 71
    invoke-static {v2, v5, v6}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    if-eqz v6, :cond_2

    .line 76
    .line 77
    invoke-virtual {v0, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v5

    .line 81
    check-cast v5, Ljava/util/List;

    .line 82
    .line 83
    invoke-interface {v5, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :cond_3
    return-object v0
.end method

.method public static e(Ljava/util/List;Landroid/util/Size;Z)V
    .locals 5

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    add-int/lit8 v1, v1, -0x1

    .line 11
    .line 12
    :goto_0
    if-ltz v1, :cond_1

    .line 13
    .line 14
    invoke-interface {p0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast v2, Landroid/util/Size;

    .line 19
    .line 20
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 25
    .line 26
    .line 27
    move-result v4

    .line 28
    if-lt v3, v4, :cond_0

    .line 29
    .line 30
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 35
    .line 36
    .line 37
    move-result v4

    .line 38
    if-ge v3, v4, :cond_1

    .line 39
    .line 40
    :cond_0
    const/4 v3, 0x0

    .line 41
    invoke-virtual {v0, v3, v2}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    add-int/lit8 v1, v1, -0x1

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    invoke-interface {p0, v0}, Ljava/util/List;->removeAll(Ljava/util/Collection;)Z

    .line 48
    .line 49
    .line 50
    invoke-static {p0}, Ljava/util/Collections;->reverse(Ljava/util/List;)V

    .line 51
    .line 52
    .line 53
    if-eqz p2, :cond_2

    .line 54
    .line 55
    invoke-interface {p0, v0}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 56
    .line 57
    .line 58
    :cond_2
    return-void
.end method

.method public static f(Ljava/util/List;Landroid/util/Size;Z)V
    .locals 6

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    move v2, v1

    .line 8
    :goto_0
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 9
    .line 10
    .line 11
    move-result v3

    .line 12
    if-ge v2, v3, :cond_1

    .line 13
    .line 14
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    check-cast v3, Landroid/util/Size;

    .line 19
    .line 20
    invoke-virtual {v3}, Landroid/util/Size;->getWidth()I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    if-gt v4, v5, :cond_0

    .line 29
    .line 30
    invoke-virtual {v3}, Landroid/util/Size;->getHeight()I

    .line 31
    .line 32
    .line 33
    move-result v4

    .line 34
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    if-le v4, v5, :cond_1

    .line 39
    .line 40
    :cond_0
    invoke-virtual {v0, v1, v3}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    invoke-interface {p0, v0}, Ljava/util/List;->removeAll(Ljava/util/Collection;)Z

    .line 47
    .line 48
    .line 49
    if-eqz p2, :cond_2

    .line 50
    .line 51
    invoke-interface {p0, v0}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 52
    .line 53
    .line 54
    :cond_2
    return-void
.end method


# virtual methods
.method public final b(Lm33;)Ljava/util/List;
    .locals 14

    .line 1
    move-object v0, p1

    .line 2
    check-cast v0, Lrc1;

    .line 3
    .line 4
    sget-object v1, Lrc1;->z:Lce;

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    invoke-interface {v0, v1, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    check-cast v1, Ljava/util/List;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    new-instance v3, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {v3, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object v3, v2

    .line 22
    :goto_0
    if-eqz v3, :cond_1

    .line 23
    .line 24
    return-object v3

    .line 25
    :cond_1
    sget-object v1, Lrc1;->y:Lce;

    .line 26
    .line 27
    invoke-interface {v0, v1, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    check-cast v1, Lde2;

    .line 32
    .line 33
    sget-object v3, Lrc1;->x:Lce;

    .line 34
    .line 35
    invoke-interface {v0, v3, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    check-cast v3, Ljava/util/List;

    .line 40
    .line 41
    invoke-interface {p1}, Lpc1;->q()I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-eqz v3, :cond_3

    .line 46
    .line 47
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    :cond_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    if-eqz v5, :cond_3

    .line 56
    .line 57
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v5

    .line 61
    check-cast v5, Landroid/util/Pair;

    .line 62
    .line 63
    iget-object v6, v5, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v6, Ljava/lang/Integer;

    .line 66
    .line 67
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    if-ne v6, v4, :cond_2

    .line 72
    .line 73
    iget-object v3, v5, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v3, [Landroid/util/Size;

    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_3
    move-object v3, v2

    .line 79
    :goto_1
    if-nez v3, :cond_4

    .line 80
    .line 81
    move-object v3, v2

    .line 82
    goto :goto_2

    .line 83
    :cond_4
    invoke-static {v3}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    :goto_2
    iget-object v5, p0, Las2;->a:Ldt;

    .line 88
    .line 89
    if-nez v3, :cond_5

    .line 90
    .line 91
    invoke-interface {v5, v4}, Ldt;->u0(I)Ljava/util/List;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    :cond_5
    new-instance v6, Ljava/util/ArrayList;

    .line 96
    .line 97
    invoke-direct {v6, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 98
    .line 99
    .line 100
    new-instance v3, Lo30;

    .line 101
    .line 102
    const/4 v7, 0x1

    .line 103
    invoke-direct {v3, v7}, Lo30;-><init>(Z)V

    .line 104
    .line 105
    .line 106
    invoke-static {v6, v3}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 110
    .line 111
    .line 112
    move-result v3

    .line 113
    const-string v8, "SupportedOutputSizesCollector"

    .line 114
    .line 115
    if-eqz v3, :cond_6

    .line 116
    .line 117
    new-instance v3, Ljava/lang/StringBuilder;

    .line 118
    .line 119
    const-string v9, "The retrieved supported resolutions from camera info internal is empty. Format is "

    .line 120
    .line 121
    invoke-direct {v3, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    const-string v4, "."

    .line 128
    .line 129
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v3

    .line 136
    invoke-static {v8, v3}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    :cond_6
    const/4 v3, 0x0

    .line 140
    if-nez v1, :cond_19

    .line 141
    .line 142
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 143
    .line 144
    .line 145
    move-result v0

    .line 146
    if-eqz v0, :cond_7

    .line 147
    .line 148
    return-object v6

    .line 149
    :cond_7
    new-instance v0, Ljava/util/ArrayList;

    .line 150
    .line 151
    invoke-direct {v0, v6}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 152
    .line 153
    .line 154
    new-instance v1, Lo30;

    .line 155
    .line 156
    invoke-direct {v1, v7}, Lo30;-><init>(Z)V

    .line 157
    .line 158
    .line 159
    invoke-static {v0, v1}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 160
    .line 161
    .line 162
    new-instance v1, Ljava/util/ArrayList;

    .line 163
    .line 164
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 165
    .line 166
    .line 167
    check-cast p1, Lrc1;

    .line 168
    .line 169
    sget-object v4, Lrc1;->w:Lce;

    .line 170
    .line 171
    invoke-interface {p1, v4, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    move-result-object v4

    .line 175
    check-cast v4, Landroid/util/Size;

    .line 176
    .line 177
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 178
    .line 179
    .line 180
    move-result-object v5

    .line 181
    check-cast v5, Landroid/util/Size;

    .line 182
    .line 183
    if-eqz v4, :cond_8

    .line 184
    .line 185
    invoke-static {v5}, Ldn2;->a(Landroid/util/Size;)I

    .line 186
    .line 187
    .line 188
    move-result v6

    .line 189
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 190
    .line 191
    .line 192
    move-result v8

    .line 193
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 194
    .line 195
    .line 196
    move-result v9

    .line 197
    mul-int/2addr v9, v8

    .line 198
    if-ge v6, v9, :cond_9

    .line 199
    .line 200
    :cond_8
    move-object v4, v5

    .line 201
    :cond_9
    iget-object p0, p0, Las2;->e:Lbs2;

    .line 202
    .line 203
    invoke-virtual {p0, p1}, Lbs2;->a(Lrc1;)Landroid/util/Size;

    .line 204
    .line 205
    .line 206
    move-result-object v5

    .line 207
    sget-object v6, Ldn2;->c:Landroid/util/Size;

    .line 208
    .line 209
    invoke-static {v6}, Ldn2;->a(Landroid/util/Size;)I

    .line 210
    .line 211
    .line 212
    move-result v8

    .line 213
    invoke-static {v4}, Ldn2;->a(Landroid/util/Size;)I

    .line 214
    .line 215
    .line 216
    move-result v9

    .line 217
    if-ge v9, v8, :cond_a

    .line 218
    .line 219
    sget-object v6, Ldn2;->a:Landroid/util/Size;

    .line 220
    .line 221
    goto :goto_3

    .line 222
    :cond_a
    if-eqz v5, :cond_b

    .line 223
    .line 224
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 225
    .line 226
    .line 227
    move-result v9

    .line 228
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 229
    .line 230
    .line 231
    move-result v10

    .line 232
    mul-int/2addr v10, v9

    .line 233
    if-ge v10, v8, :cond_b

    .line 234
    .line 235
    move-object v6, v5

    .line 236
    :cond_b
    :goto_3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 237
    .line 238
    .line 239
    move-result v8

    .line 240
    move v9, v3

    .line 241
    :cond_c
    :goto_4
    if-ge v9, v8, :cond_d

    .line 242
    .line 243
    invoke-virtual {v0, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 244
    .line 245
    .line 246
    move-result-object v10

    .line 247
    add-int/lit8 v9, v9, 0x1

    .line 248
    .line 249
    check-cast v10, Landroid/util/Size;

    .line 250
    .line 251
    invoke-static {v10}, Ldn2;->a(Landroid/util/Size;)I

    .line 252
    .line 253
    .line 254
    move-result v11

    .line 255
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 256
    .line 257
    .line 258
    move-result v12

    .line 259
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 260
    .line 261
    .line 262
    move-result v13

    .line 263
    mul-int/2addr v13, v12

    .line 264
    if-gt v11, v13, :cond_c

    .line 265
    .line 266
    invoke-virtual {v10}, Landroid/util/Size;->getWidth()I

    .line 267
    .line 268
    .line 269
    move-result v11

    .line 270
    invoke-virtual {v10}, Landroid/util/Size;->getHeight()I

    .line 271
    .line 272
    .line 273
    move-result v12

    .line 274
    mul-int/2addr v12, v11

    .line 275
    invoke-static {v6}, Ldn2;->a(Landroid/util/Size;)I

    .line 276
    .line 277
    .line 278
    move-result v11

    .line 279
    if-lt v12, v11, :cond_c

    .line 280
    .line 281
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 282
    .line 283
    .line 284
    move-result v11

    .line 285
    if-nez v11, :cond_c

    .line 286
    .line 287
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 288
    .line 289
    .line 290
    goto :goto_4

    .line 291
    :cond_d
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 292
    .line 293
    .line 294
    move-result v8

    .line 295
    if-nez v8, :cond_18

    .line 296
    .line 297
    sget-object v0, Lrc1;->q:Lce;

    .line 298
    .line 299
    invoke-interface {p1, v0}, Lab2;->h(Lce;)Z

    .line 300
    .line 301
    .line 302
    move-result v4

    .line 303
    if-eqz v4, :cond_e

    .line 304
    .line 305
    invoke-interface {p1, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 306
    .line 307
    .line 308
    move-result-object v0

    .line 309
    check-cast v0, Ljava/lang/Integer;

    .line 310
    .line 311
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 312
    .line 313
    .line 314
    move-result v0

    .line 315
    iget-boolean v4, p0, Lbs2;->d:Z

    .line 316
    .line 317
    invoke-static {v0, v4}, Las2;->c(IZ)Landroid/util/Rational;

    .line 318
    .line 319
    .line 320
    move-result-object v0

    .line 321
    goto :goto_5

    .line 322
    :cond_e
    invoke-virtual {p0, p1}, Lbs2;->a(Lrc1;)Landroid/util/Size;

    .line 323
    .line 324
    .line 325
    move-result-object v0

    .line 326
    if-eqz v0, :cond_11

    .line 327
    .line 328
    invoke-static {v1}, Las2;->a(Ljava/util/ArrayList;)Ljava/util/ArrayList;

    .line 329
    .line 330
    .line 331
    move-result-object v4

    .line 332
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 333
    .line 334
    .line 335
    move-result v6

    .line 336
    move v8, v3

    .line 337
    :cond_f
    if-ge v8, v6, :cond_10

    .line 338
    .line 339
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 340
    .line 341
    .line 342
    move-result-object v9

    .line 343
    add-int/lit8 v8, v8, 0x1

    .line 344
    .line 345
    check-cast v9, Landroid/util/Rational;

    .line 346
    .line 347
    sget-object v10, Ldn2;->c:Landroid/util/Size;

    .line 348
    .line 349
    invoke-static {v0, v9, v10}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 350
    .line 351
    .line 352
    move-result v10

    .line 353
    if-eqz v10, :cond_f

    .line 354
    .line 355
    move-object v0, v9

    .line 356
    goto :goto_5

    .line 357
    :cond_10
    new-instance v4, Landroid/util/Rational;

    .line 358
    .line 359
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 360
    .line 361
    .line 362
    move-result v6

    .line 363
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 364
    .line 365
    .line 366
    move-result v0

    .line 367
    invoke-direct {v4, v6, v0}, Landroid/util/Rational;-><init>(II)V

    .line 368
    .line 369
    .line 370
    move-object v0, v4

    .line 371
    goto :goto_5

    .line 372
    :cond_11
    move-object v0, v2

    .line 373
    :goto_5
    if-nez v5, :cond_12

    .line 374
    .line 375
    sget-object v4, Lrc1;->v:Lce;

    .line 376
    .line 377
    invoke-interface {p1, v4, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 378
    .line 379
    .line 380
    move-result-object p1

    .line 381
    move-object v5, p1

    .line 382
    check-cast v5, Landroid/util/Size;

    .line 383
    .line 384
    :cond_12
    new-instance p1, Ljava/util/ArrayList;

    .line 385
    .line 386
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 387
    .line 388
    .line 389
    new-instance v2, Ljava/util/HashMap;

    .line 390
    .line 391
    if-nez v0, :cond_13

    .line 392
    .line 393
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 394
    .line 395
    .line 396
    if-eqz v5, :cond_17

    .line 397
    .line 398
    invoke-static {p1, v5, v7}, Las2;->e(Ljava/util/List;Landroid/util/Size;Z)V

    .line 399
    .line 400
    .line 401
    return-object p1

    .line 402
    :cond_13
    invoke-static {v1}, Las2;->d(Ljava/util/ArrayList;)Ljava/util/HashMap;

    .line 403
    .line 404
    .line 405
    move-result-object v1

    .line 406
    if-eqz v5, :cond_14

    .line 407
    .line 408
    invoke-virtual {v1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 409
    .line 410
    .line 411
    move-result-object v2

    .line 412
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 413
    .line 414
    .line 415
    move-result-object v2

    .line 416
    :goto_6
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 417
    .line 418
    .line 419
    move-result v4

    .line 420
    if-eqz v4, :cond_14

    .line 421
    .line 422
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 423
    .line 424
    .line 425
    move-result-object v4

    .line 426
    check-cast v4, Landroid/util/Rational;

    .line 427
    .line 428
    invoke-virtual {v1, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 429
    .line 430
    .line 431
    move-result-object v4

    .line 432
    check-cast v4, Ljava/util/List;

    .line 433
    .line 434
    invoke-static {v4, v5, v7}, Las2;->e(Ljava/util/List;Landroid/util/Size;Z)V

    .line 435
    .line 436
    .line 437
    goto :goto_6

    .line 438
    :cond_14
    new-instance v2, Ljava/util/ArrayList;

    .line 439
    .line 440
    invoke-virtual {v1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 441
    .line 442
    .line 443
    move-result-object v4

    .line 444
    invoke-direct {v2, v4}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 445
    .line 446
    .line 447
    new-instance v4, Lkb;

    .line 448
    .line 449
    iget-object p0, p0, Lbs2;->c:Landroid/util/Rational;

    .line 450
    .line 451
    invoke-direct {v4, v0, p0}, Lkb;-><init>(Landroid/util/Rational;Landroid/util/Rational;)V

    .line 452
    .line 453
    .line 454
    invoke-static {v2, v4}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 455
    .line 456
    .line 457
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 458
    .line 459
    .line 460
    move-result p0

    .line 461
    :cond_15
    if-ge v3, p0, :cond_17

    .line 462
    .line 463
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    move-result-object v0

    .line 467
    add-int/lit8 v3, v3, 0x1

    .line 468
    .line 469
    check-cast v0, Landroid/util/Rational;

    .line 470
    .line 471
    invoke-virtual {v1, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    check-cast v0, Ljava/util/List;

    .line 476
    .line 477
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 478
    .line 479
    .line 480
    move-result-object v0

    .line 481
    :cond_16
    :goto_7
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 482
    .line 483
    .line 484
    move-result v4

    .line 485
    if-eqz v4, :cond_15

    .line 486
    .line 487
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 488
    .line 489
    .line 490
    move-result-object v4

    .line 491
    check-cast v4, Landroid/util/Size;

    .line 492
    .line 493
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 494
    .line 495
    .line 496
    move-result v5

    .line 497
    if-nez v5, :cond_16

    .line 498
    .line 499
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 500
    .line 501
    .line 502
    goto :goto_7

    .line 503
    :cond_17
    return-object p1

    .line 504
    :cond_18
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 505
    .line 506
    new-instance p1, Ljava/lang/StringBuilder;

    .line 507
    .line 508
    const-string v1, "All supported output sizes are filtered out according to current resolution selection settings. \nminSize = "

    .line 509
    .line 510
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 511
    .line 512
    .line 513
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 514
    .line 515
    .line 516
    const-string v1, "\nmaxSize = "

    .line 517
    .line 518
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 519
    .line 520
    .line 521
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 522
    .line 523
    .line 524
    const-string v1, "\ninitial size list: "

    .line 525
    .line 526
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 527
    .line 528
    .line 529
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 530
    .line 531
    .line 532
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 533
    .line 534
    .line 535
    move-result-object p1

    .line 536
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 537
    .line 538
    .line 539
    throw p0

    .line 540
    :cond_19
    move-object v4, p1

    .line 541
    check-cast v4, Lrc1;

    .line 542
    .line 543
    sget-object v9, Lrc1;->w:Lce;

    .line 544
    .line 545
    invoke-interface {v4, v9, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 546
    .line 547
    .line 548
    move-result-object v4

    .line 549
    check-cast v4, Landroid/util/Size;

    .line 550
    .line 551
    invoke-interface {v0, v3}, Lrc1;->E(I)I

    .line 552
    .line 553
    .line 554
    move-result v9

    .line 555
    sget-object v10, Lm33;->O:Lce;

    .line 556
    .line 557
    sget-object v11, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 558
    .line 559
    invoke-interface {p1, v10, v11}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 560
    .line 561
    .line 562
    move-result-object v10

    .line 563
    check-cast v10, Ljava/lang/Boolean;

    .line 564
    .line 565
    invoke-virtual {v10}, Ljava/lang/Boolean;->booleanValue()Z

    .line 566
    .line 567
    .line 568
    move-result v10

    .line 569
    if-nez v10, :cond_1a

    .line 570
    .line 571
    invoke-interface {p1}, Lpc1;->q()I

    .line 572
    .line 573
    .line 574
    move-result v10

    .line 575
    iget-boolean v1, v1, Lde2;->d:Z

    .line 576
    .line 577
    if-ne v1, v7, :cond_1a

    .line 578
    .line 579
    new-instance v1, Ljava/util/ArrayList;

    .line 580
    .line 581
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 582
    .line 583
    .line 584
    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 585
    .line 586
    .line 587
    invoke-interface {v5, v10}, Ldt;->c0(I)Ljava/util/List;

    .line 588
    .line 589
    .line 590
    move-result-object v5

    .line 591
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 592
    .line 593
    .line 594
    new-instance v5, Lo30;

    .line 595
    .line 596
    invoke-direct {v5, v7}, Lo30;-><init>(Z)V

    .line 597
    .line 598
    .line 599
    invoke-static {v1, v5}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 600
    .line 601
    .line 602
    move-object v6, v1

    .line 603
    :cond_1a
    new-instance v1, Ljava/lang/StringBuilder;

    .line 604
    .line 605
    const-string v5, "useCaseConfig = "

    .line 606
    .line 607
    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 608
    .line 609
    .line 610
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 611
    .line 612
    .line 613
    const-string p1, ", candidateSizes = "

    .line 614
    .line 615
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 616
    .line 617
    .line 618
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 619
    .line 620
    .line 621
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 622
    .line 623
    .line 624
    move-result-object p1

    .line 625
    invoke-static {v8, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 626
    .line 627
    .line 628
    sget-object p1, Lrc1;->y:Lce;

    .line 629
    .line 630
    invoke-interface {v0, p1}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 631
    .line 632
    .line 633
    move-result-object p1

    .line 634
    check-cast p1, Lde2;

    .line 635
    .line 636
    iget-object v0, p1, Lde2;->a:Lgw1;

    .line 637
    .line 638
    invoke-static {v6}, Las2;->d(Ljava/util/ArrayList;)Ljava/util/HashMap;

    .line 639
    .line 640
    .line 641
    move-result-object v1

    .line 642
    iget-object v5, p0, Las2;->d:Landroid/util/Rational;

    .line 643
    .line 644
    if-eqz v5, :cond_1b

    .line 645
    .line 646
    invoke-virtual {v5}, Landroid/util/Rational;->getNumerator()I

    .line 647
    .line 648
    .line 649
    move-result v6

    .line 650
    invoke-virtual {v5}, Landroid/util/Rational;->getDenominator()I

    .line 651
    .line 652
    .line 653
    move-result v8

    .line 654
    if-ge v6, v8, :cond_1b

    .line 655
    .line 656
    move v6, v3

    .line 657
    goto :goto_8

    .line 658
    :cond_1b
    move v6, v7

    .line 659
    :goto_8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 660
    .line 661
    .line 662
    invoke-static {v3, v6}, Las2;->c(IZ)Landroid/util/Rational;

    .line 663
    .line 664
    .line 665
    move-result-object v0

    .line 666
    new-instance v6, Ljava/util/ArrayList;

    .line 667
    .line 668
    invoke-virtual {v1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 669
    .line 670
    .line 671
    move-result-object v8

    .line 672
    invoke-direct {v6, v8}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 673
    .line 674
    .line 675
    new-instance v8, Lkb;

    .line 676
    .line 677
    invoke-direct {v8, v0, v5}, Lkb;-><init>(Landroid/util/Rational;Landroid/util/Rational;)V

    .line 678
    .line 679
    .line 680
    invoke-static {v6, v8}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 681
    .line 682
    .line 683
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 684
    .line 685
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 686
    .line 687
    .line 688
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 689
    .line 690
    .line 691
    move-result v5

    .line 692
    move v8, v3

    .line 693
    :goto_9
    if-ge v8, v5, :cond_1c

    .line 694
    .line 695
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 696
    .line 697
    .line 698
    move-result-object v10

    .line 699
    add-int/lit8 v8, v8, 0x1

    .line 700
    .line 701
    check-cast v10, Landroid/util/Rational;

    .line 702
    .line 703
    invoke-virtual {v1, v10}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 704
    .line 705
    .line 706
    move-result-object v11

    .line 707
    check-cast v11, Ljava/util/List;

    .line 708
    .line 709
    invoke-virtual {v0, v10, v11}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 710
    .line 711
    .line 712
    goto :goto_9

    .line 713
    :cond_1c
    if-eqz v4, :cond_1f

    .line 714
    .line 715
    sget-object v1, Ldn2;->a:Landroid/util/Size;

    .line 716
    .line 717
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 718
    .line 719
    .line 720
    move-result v1

    .line 721
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 722
    .line 723
    .line 724
    move-result v4

    .line 725
    mul-int/2addr v4, v1

    .line 726
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 727
    .line 728
    .line 729
    move-result-object v1

    .line 730
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 731
    .line 732
    .line 733
    move-result-object v1

    .line 734
    :goto_a
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 735
    .line 736
    .line 737
    move-result v5

    .line 738
    if-eqz v5, :cond_1f

    .line 739
    .line 740
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 741
    .line 742
    .line 743
    move-result-object v5

    .line 744
    check-cast v5, Landroid/util/Rational;

    .line 745
    .line 746
    invoke-virtual {v0, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 747
    .line 748
    .line 749
    move-result-object v5

    .line 750
    check-cast v5, Ljava/util/List;

    .line 751
    .line 752
    new-instance v6, Ljava/util/ArrayList;

    .line 753
    .line 754
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 755
    .line 756
    .line 757
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 758
    .line 759
    .line 760
    move-result-object v8

    .line 761
    :cond_1d
    :goto_b
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 762
    .line 763
    .line 764
    move-result v10

    .line 765
    if-eqz v10, :cond_1e

    .line 766
    .line 767
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 768
    .line 769
    .line 770
    move-result-object v10

    .line 771
    check-cast v10, Landroid/util/Size;

    .line 772
    .line 773
    invoke-static {v10}, Ldn2;->a(Landroid/util/Size;)I

    .line 774
    .line 775
    .line 776
    move-result v11

    .line 777
    if-gt v11, v4, :cond_1d

    .line 778
    .line 779
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 780
    .line 781
    .line 782
    goto :goto_b

    .line 783
    :cond_1e
    invoke-interface {v5}, Ljava/util/List;->clear()V

    .line 784
    .line 785
    .line 786
    invoke-interface {v5, v6}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 787
    .line 788
    .line 789
    goto :goto_a

    .line 790
    :cond_1f
    iget-object v1, p1, Lde2;->b:Lee2;

    .line 791
    .line 792
    if-eqz v1, :cond_25

    .line 793
    .line 794
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 795
    .line 796
    .line 797
    move-result-object v4

    .line 798
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 799
    .line 800
    .line 801
    move-result-object v4

    .line 802
    :cond_20
    :goto_c
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 803
    .line 804
    .line 805
    move-result v5

    .line 806
    if-eqz v5, :cond_25

    .line 807
    .line 808
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 809
    .line 810
    .line 811
    move-result-object v5

    .line 812
    check-cast v5, Landroid/util/Rational;

    .line 813
    .line 814
    invoke-virtual {v0, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 815
    .line 816
    .line 817
    move-result-object v5

    .line 818
    check-cast v5, Ljava/util/List;

    .line 819
    .line 820
    invoke-interface {v5}, Ljava/util/List;->isEmpty()Z

    .line 821
    .line 822
    .line 823
    move-result v6

    .line 824
    if-nez v6, :cond_20

    .line 825
    .line 826
    iget-boolean v6, v1, Lee2;->b:Z

    .line 827
    .line 828
    sget-object v8, Lee2;->c:Lee2;

    .line 829
    .line 830
    if-eq v1, v8, :cond_20

    .line 831
    .line 832
    iget-object v8, v1, Lee2;->a:Landroid/util/Size;

    .line 833
    .line 834
    if-eqz v6, :cond_24

    .line 835
    .line 836
    if-eq v6, v7, :cond_23

    .line 837
    .line 838
    const/4 v10, 0x2

    .line 839
    if-eq v6, v10, :cond_22

    .line 840
    .line 841
    const/4 v10, 0x3

    .line 842
    if-eq v6, v10, :cond_21

    .line 843
    .line 844
    const/4 v10, 0x4

    .line 845
    if-ne v6, v10, :cond_20

    .line 846
    .line 847
    invoke-static {v5, v8, v3}, Las2;->f(Ljava/util/List;Landroid/util/Size;Z)V

    .line 848
    .line 849
    .line 850
    goto :goto_c

    .line 851
    :cond_21
    invoke-static {v5, v8, v7}, Las2;->f(Ljava/util/List;Landroid/util/Size;Z)V

    .line 852
    .line 853
    .line 854
    goto :goto_c

    .line 855
    :cond_22
    invoke-static {v5, v8, v3}, Las2;->e(Ljava/util/List;Landroid/util/Size;Z)V

    .line 856
    .line 857
    .line 858
    goto :goto_c

    .line 859
    :cond_23
    invoke-static {v5, v8, v7}, Las2;->e(Ljava/util/List;Landroid/util/Size;Z)V

    .line 860
    .line 861
    .line 862
    goto :goto_c

    .line 863
    :cond_24
    invoke-interface {v5, v8}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 864
    .line 865
    .line 866
    move-result v6

    .line 867
    invoke-interface {v5}, Ljava/util/List;->clear()V

    .line 868
    .line 869
    .line 870
    if-eqz v6, :cond_20

    .line 871
    .line 872
    invoke-interface {v5, v8}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 873
    .line 874
    .line 875
    goto :goto_c

    .line 876
    :cond_25
    new-instance v1, Ljava/util/ArrayList;

    .line 877
    .line 878
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 879
    .line 880
    .line 881
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 882
    .line 883
    .line 884
    move-result-object v0

    .line 885
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 886
    .line 887
    .line 888
    move-result-object v0

    .line 889
    :cond_26
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 890
    .line 891
    .line 892
    move-result v4

    .line 893
    if-eqz v4, :cond_28

    .line 894
    .line 895
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 896
    .line 897
    .line 898
    move-result-object v4

    .line 899
    check-cast v4, Ljava/util/List;

    .line 900
    .line 901
    invoke-interface {v4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 902
    .line 903
    .line 904
    move-result-object v4

    .line 905
    :cond_27
    :goto_d
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 906
    .line 907
    .line 908
    move-result v5

    .line 909
    if-eqz v5, :cond_26

    .line 910
    .line 911
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 912
    .line 913
    .line 914
    move-result-object v5

    .line 915
    check-cast v5, Landroid/util/Size;

    .line 916
    .line 917
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 918
    .line 919
    .line 920
    move-result v6

    .line 921
    if-nez v6, :cond_27

    .line 922
    .line 923
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 924
    .line 925
    .line 926
    goto :goto_d

    .line 927
    :cond_28
    iget-object p1, p1, Lde2;->c:Lb70;

    .line 928
    .line 929
    if-nez p1, :cond_29

    .line 930
    .line 931
    return-object v1

    .line 932
    :cond_29
    invoke-static {v9}, Lnx3;->b(I)I

    .line 933
    .line 934
    .line 935
    move-result v0

    .line 936
    iget v4, p0, Las2;->c:I

    .line 937
    .line 938
    if-ne v4, v7, :cond_2a

    .line 939
    .line 940
    move v3, v7

    .line 941
    :cond_2a
    iget p0, p0, Las2;->b:I

    .line 942
    .line 943
    invoke-static {v0, p0, v3}, Lnx3;->a(IIZ)I

    .line 944
    .line 945
    .line 946
    new-instance p0, Ljava/util/ArrayList;

    .line 947
    .line 948
    invoke-direct {p0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 949
    .line 950
    .line 951
    iget-byte v0, p1, Lb70;->W:B

    .line 952
    .line 953
    iget-object p1, p1, Lb70;->X:Ljava/lang/Object;

    .line 954
    .line 955
    packed-switch v0, :pswitch_data_0

    .line 956
    .line 957
    .line 958
    check-cast p1, Lv81;

    .line 959
    .line 960
    iget-object p1, p1, Lv81;->W:Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 961
    .line 962
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getTargetResolution()Lcom/margelo/nitro/camera/Size;

    .line 963
    .line 964
    .line 965
    move-result-object p1

    .line 966
    invoke-static {p1}, Lnx3;->c(Lcom/margelo/nitro/camera/Size;)Landroid/util/Size;

    .line 967
    .line 968
    .line 969
    move-result-object p1

    .line 970
    new-instance v0, Len2;

    .line 971
    .line 972
    invoke-direct {v0, p1, v7}, Len2;-><init>(Landroid/util/Size;B)V

    .line 973
    .line 974
    .line 975
    invoke-static {p0, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 976
    .line 977
    .line 978
    move-result-object p0

    .line 979
    goto :goto_e

    .line 980
    :pswitch_0
    check-cast p1, La71;

    .line 981
    .line 982
    iget-object p1, p1, La71;->W:Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 983
    .line 984
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/FrameOutputOptions;->getTargetResolution()Lcom/margelo/nitro/camera/Size;

    .line 985
    .line 986
    .line 987
    move-result-object p1

    .line 988
    invoke-static {p1}, Lnx3;->c(Lcom/margelo/nitro/camera/Size;)Landroid/util/Size;

    .line 989
    .line 990
    .line 991
    move-result-object p1

    .line 992
    new-instance v0, Len2;

    .line 993
    .line 994
    invoke-direct {v0, p1, v7}, Len2;-><init>(Landroid/util/Size;B)V

    .line 995
    .line 996
    .line 997
    invoke-static {p0, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 998
    .line 999
    .line 1000
    move-result-object p0

    .line 1001
    goto :goto_e

    .line 1002
    :pswitch_1
    check-cast p1, Lt61;

    .line 1003
    .line 1004
    iget-object p1, p1, Lt61;->W:Lcom/margelo/nitro/camera/DepthFrameOutputOptions;

    .line 1005
    .line 1006
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/DepthFrameOutputOptions;->getTargetResolution()Lcom/margelo/nitro/camera/Size;

    .line 1007
    .line 1008
    .line 1009
    move-result-object p1

    .line 1010
    invoke-static {p1}, Lnx3;->c(Lcom/margelo/nitro/camera/Size;)Landroid/util/Size;

    .line 1011
    .line 1012
    .line 1013
    move-result-object p1

    .line 1014
    new-instance v0, Len2;

    .line 1015
    .line 1016
    invoke-direct {v0, p1, v7}, Len2;-><init>(Landroid/util/Size;B)V

    .line 1017
    .line 1018
    .line 1019
    invoke-static {p0, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 1020
    .line 1021
    .line 1022
    move-result-object p0

    .line 1023
    :goto_e
    invoke-interface {v1, p0}, Ljava/util/List;->containsAll(Ljava/util/Collection;)Z

    .line 1024
    .line 1025
    .line 1026
    move-result p1

    .line 1027
    if-eqz p1, :cond_2b

    .line 1028
    .line 1029
    return-object p0

    .line 1030
    :cond_2b
    const-string p0, "The returned sizes list of the resolution filter must be a subset of the provided sizes list."

    .line 1031
    .line 1032
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 1033
    .line 1034
    .line 1035
    return-object v2

    .line 1036
    nop

    .line 1037
    :pswitch_data_0
    .packed-switch 0xb
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
