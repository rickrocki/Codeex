.class public abstract Lph1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lae1;


# direct methods
.method static constructor <clinit>()V
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    const/4 v1, 0x7

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/4 v2, 0x4

    .line 12
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    const/4 v4, 0x5

    .line 17
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    filled-new-array {v0, v1, v3, v4}, [Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    new-instance v1, Lae1;

    .line 26
    .line 27
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 28
    .line 29
    .line 30
    invoke-static {v1, v0}, Ljava/util/Collections;->addAll(Ljava/util/Collection;[Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    sput-object v1, Lph1;->a:Lae1;

    .line 34
    .line 35
    return-void
.end method

.method public static final a(Leg2;Ldl0;)I
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Ldl0;->z()V

    .line 8
    .line 9
    .line 10
    iget p1, p1, Ldl0;->Z:I

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    sget-object v0, Lph1;->a:Lae1;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Ljava/util/AbstractList;->indexOf(Ljava/lang/Object;)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    const/4 v1, 0x0

    .line 23
    if-ltz p1, :cond_2

    .line 24
    .line 25
    invoke-virtual {p0}, Leg2;->a()Z

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-nez v2, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0}, Leg2;->a()Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-nez v2, :cond_0

    .line 36
    .line 37
    iget-byte v1, p0, Leg2;->a:B

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    const-string p0, "Rotation is set to use EXIF"

    .line 41
    .line 42
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    return v1

    .line 46
    :cond_1
    :goto_0
    div-int/lit8 v1, v1, 0x5a

    .line 47
    .line 48
    add-int/2addr v1, p1

    .line 49
    invoke-virtual {v0}, Ljava/util/AbstractCollection;->size()I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    rem-int/2addr v1, p0

    .line 54
    invoke-virtual {v0, v1}, Ljava/util/AbstractList;->get(I)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    check-cast p0, Ljava/lang/Number;

    .line 62
    .line 63
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    return p0

    .line 68
    :cond_2
    const-string p0, "Only accepts inverted exif orientations"

    .line 69
    .line 70
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    return v1
.end method

.method public static final b(Leg2;Ldl0;)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-byte v0, p0, Leg2;->a:B

    .line 8
    .line 9
    const/4 v1, -0x2

    .line 10
    const/4 v2, 0x0

    .line 11
    if-eq v0, v1, :cond_3

    .line 12
    .line 13
    invoke-virtual {p1}, Ldl0;->z()V

    .line 14
    .line 15
    .line 16
    iget v1, p1, Ldl0;->Y:I

    .line 17
    .line 18
    const/16 v3, 0x5a

    .line 19
    .line 20
    if-eq v1, v3, :cond_0

    .line 21
    .line 22
    const/16 v3, 0xb4

    .line 23
    .line 24
    if-eq v1, v3, :cond_0

    .line 25
    .line 26
    const/16 v3, 0x10e

    .line 27
    .line 28
    if-eq v1, v3, :cond_0

    .line 29
    .line 30
    move p1, v2

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    invoke-virtual {p1}, Ldl0;->z()V

    .line 33
    .line 34
    .line 35
    iget p1, p1, Ldl0;->Y:I

    .line 36
    .line 37
    :goto_0
    invoke-virtual {p0}, Leg2;->a()Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_1

    .line 42
    .line 43
    return p1

    .line 44
    :cond_1
    invoke-virtual {p0}, Leg2;->a()Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-nez p0, :cond_2

    .line 49
    .line 50
    add-int/2addr v0, p1

    .line 51
    rem-int/lit16 v0, v0, 0x168

    .line 52
    .line 53
    return v0

    .line 54
    :cond_2
    const-string p0, "Rotation is set to use EXIF"

    .line 55
    .line 56
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    :cond_3
    return v2
.end method

.method public static final c(Leg2;Lce2;Ldl0;Z)I
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 v0, 0x8

    .line 8
    .line 9
    if-eqz p3, :cond_4

    .line 10
    .line 11
    if-eqz p1, :cond_4

    .line 12
    .line 13
    invoke-static {p0, p2}, Lph1;->b(Leg2;Ldl0;)I

    .line 14
    .line 15
    .line 16
    move-result p3

    .line 17
    invoke-virtual {p2}, Ldl0;->z()V

    .line 18
    .line 19
    .line 20
    iget v1, p2, Ldl0;->Z:I

    .line 21
    .line 22
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    sget-object v2, Lph1;->a:Lae1;

    .line 27
    .line 28
    invoke-virtual {v2, v1}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_0

    .line 33
    .line 34
    invoke-static {p0, p2}, Lph1;->a(Leg2;Ldl0;)I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const/4 p0, 0x0

    .line 40
    :goto_0
    const/16 v1, 0x5a

    .line 41
    .line 42
    if-eq p3, v1, :cond_1

    .line 43
    .line 44
    const/16 v1, 0x10e

    .line 45
    .line 46
    if-eq p3, v1, :cond_1

    .line 47
    .line 48
    const/4 p3, 0x5

    .line 49
    if-eq p0, p3, :cond_1

    .line 50
    .line 51
    const/4 p3, 0x7

    .line 52
    if-eq p0, p3, :cond_1

    .line 53
    .line 54
    invoke-virtual {p2}, Ldl0;->z()V

    .line 55
    .line 56
    .line 57
    iget p0, p2, Ldl0;->a0:I

    .line 58
    .line 59
    invoke-virtual {p2}, Ldl0;->z()V

    .line 60
    .line 61
    .line 62
    iget p2, p2, Ldl0;->b0:I

    .line 63
    .line 64
    goto :goto_1

    .line 65
    :cond_1
    invoke-virtual {p2}, Ldl0;->z()V

    .line 66
    .line 67
    .line 68
    iget p0, p2, Ldl0;->b0:I

    .line 69
    .line 70
    invoke-virtual {p2}, Ldl0;->z()V

    .line 71
    .line 72
    .line 73
    iget p2, p2, Ldl0;->a0:I

    .line 74
    .line 75
    :goto_1
    iget p3, p1, Lce2;->a:I

    .line 76
    .line 77
    int-to-float p3, p3

    .line 78
    int-to-float p0, p0

    .line 79
    div-float/2addr p3, p0

    .line 80
    iget p1, p1, Lce2;->b:I

    .line 81
    .line 82
    int-to-float p1, p1

    .line 83
    int-to-float p2, p2

    .line 84
    div-float/2addr p1, p2

    .line 85
    invoke-static {p3, p1}, Ljava/lang/Math;->max(FF)F

    .line 86
    .line 87
    .line 88
    move-result p1

    .line 89
    mul-float p3, p0, p1

    .line 90
    .line 91
    const/high16 v1, 0x45000000    # 2048.0f

    .line 92
    .line 93
    cmpl-float p3, p3, v1

    .line 94
    .line 95
    if-lez p3, :cond_2

    .line 96
    .line 97
    div-float p1, v1, p0

    .line 98
    .line 99
    :cond_2
    mul-float p0, p2, p1

    .line 100
    .line 101
    cmpl-float p0, p0, v1

    .line 102
    .line 103
    if-lez p0, :cond_3

    .line 104
    .line 105
    div-float p1, v1, p2

    .line 106
    .line 107
    :cond_3
    const/high16 p0, 0x41000000    # 8.0f

    .line 108
    .line 109
    mul-float/2addr p1, p0

    .line 110
    const p0, 0x3f2aaaab

    .line 111
    .line 112
    .line 113
    add-float/2addr p1, p0

    .line 114
    float-to-int p0, p1

    .line 115
    if-le p0, v0, :cond_5

    .line 116
    .line 117
    :cond_4
    return v0

    .line 118
    :cond_5
    const/4 p1, 0x1

    .line 119
    if-ge p0, p1, :cond_6

    .line 120
    .line 121
    return p1

    .line 122
    :cond_6
    return p0
.end method
