.class public abstract Lcom/facebook/yoga/YogaNodeJNIBase;
.super Lvc3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Cloneable;


# instance fields
.field public W:Lcom/facebook/yoga/YogaNodeJNIBase;

.field public X:Llc3;

.field public Y:Ljava/util/ArrayList;

.field public Z:J

.field public a0:Z

.field private arr:[F

.field private mLayoutDirection:I


# direct methods
.method private final replaceChild(Lcom/facebook/yoga/YogaNodeJNIBase;I)J
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Y:Ljava/util/ArrayList;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0, p2}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p2, p1}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    iput-object p0, p1, Lcom/facebook/yoga/YogaNodeJNIBase;->W:Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 12
    .line 13
    iget-wide p0, p1, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 14
    .line 15
    return-wide p0

    .line 16
    :cond_0
    const-string p0, "Cannot replace child. YogaNode does not have children"

    .line 17
    .line 18
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const-wide/16 p0, 0x0

    .line 22
    .line 23
    return-wide p0
.end method


# virtual methods
.method public final a()Lnc3;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x5

    .line 6
    aget p0, v0, p0

    .line 7
    .line 8
    float-to-int p0, p0

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    iget p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->mLayoutDirection:I

    .line 11
    .line 12
    :goto_0
    sget-object v0, Lnc3;->X:Lew1;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    if-eqz p0, :cond_3

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    if-eq p0, v0, :cond_2

    .line 21
    .line 22
    const/4 v0, 0x2

    .line 23
    if-ne p0, v0, :cond_1

    .line 24
    .line 25
    sget-object p0, Lnc3;->a0:Lnc3;

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_1
    const-string v0, "Unknown enum value: "

    .line 29
    .line 30
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x0

    .line 38
    return-object p0

    .line 39
    :cond_2
    sget-object p0, Lnc3;->Z:Lnc3;

    .line 40
    .line 41
    return-object p0

    .line 42
    :cond_3
    sget-object p0, Lnc3;->Y:Lnc3;

    .line 43
    .line 44
    return-object p0
.end method

.method public final b()F
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x2

    .line 6
    aget p0, p0, v0

    .line 7
    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final baseline(FF)F
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    const-string p1, "Baseline function isn\'t defined!"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final c(Lpc3;)F
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_9

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    aget v3, v0, v2

    .line 8
    .line 9
    float-to-int v3, v3

    .line 10
    and-int/lit8 v4, v3, 0x2

    .line 11
    .line 12
    const/4 v5, 0x2

    .line 13
    if-ne v4, v5, :cond_9

    .line 14
    .line 15
    const/4 v4, 0x1

    .line 16
    and-int/2addr v3, v4

    .line 17
    const/4 v6, 0x4

    .line 18
    if-eq v3, v4, :cond_0

    .line 19
    .line 20
    move v2, v6

    .line 21
    :cond_0
    rsub-int/lit8 v3, v2, 0xa

    .line 22
    .line 23
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    if-eqz p1, :cond_8

    .line 28
    .line 29
    if-eq p1, v4, :cond_7

    .line 30
    .line 31
    if-eq p1, v5, :cond_6

    .line 32
    .line 33
    const/4 v4, 0x3

    .line 34
    if-eq p1, v4, :cond_5

    .line 35
    .line 36
    sget-object v4, Lnc3;->a0:Lnc3;

    .line 37
    .line 38
    if-eq p1, v6, :cond_3

    .line 39
    .line 40
    const/4 v5, 0x5

    .line 41
    if-ne p1, v5, :cond_2

    .line 42
    .line 43
    invoke-virtual {p0}, Lcom/facebook/yoga/YogaNodeJNIBase;->a()Lnc3;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    if-ne p0, v4, :cond_1

    .line 48
    .line 49
    aget p0, v0, v3

    .line 50
    .line 51
    return p0

    .line 52
    :cond_1
    rsub-int/lit8 p0, v2, 0xc

    .line 53
    .line 54
    aget p0, v0, p0

    .line 55
    .line 56
    return p0

    .line 57
    :cond_2
    const-string p0, "Cannot get layout paddings of multi-edge shorthands"

    .line 58
    .line 59
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return v1

    .line 63
    :cond_3
    invoke-virtual {p0}, Lcom/facebook/yoga/YogaNodeJNIBase;->a()Lnc3;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    if-ne p0, v4, :cond_4

    .line 68
    .line 69
    rsub-int/lit8 p0, v2, 0xc

    .line 70
    .line 71
    aget p0, v0, p0

    .line 72
    .line 73
    return p0

    .line 74
    :cond_4
    aget p0, v0, v3

    .line 75
    .line 76
    return p0

    .line 77
    :cond_5
    rsub-int/lit8 p0, v2, 0xd

    .line 78
    .line 79
    aget p0, v0, p0

    .line 80
    .line 81
    return p0

    .line 82
    :cond_6
    rsub-int/lit8 p0, v2, 0xc

    .line 83
    .line 84
    aget p0, v0, p0

    .line 85
    .line 86
    return p0

    .line 87
    :cond_7
    rsub-int/lit8 p0, v2, 0xb

    .line 88
    .line 89
    aget p0, v0, p0

    .line 90
    .line 91
    return p0

    .line 92
    :cond_8
    aget p0, v0, v3

    .line 93
    .line 94
    return p0

    .line 95
    :cond_9
    return v1
.end method

.method public final bridge clone()Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-super {p0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final d()F
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    aget p0, p0, v0

    .line 7
    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final e()F
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x3

    .line 6
    aget p0, p0, v0

    .line 7
    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final f()F
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x4

    .line 6
    aget p0, p0, v0

    .line 7
    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final g()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    aget v0, v0, p0

    .line 7
    .line 8
    float-to-int v0, v0

    .line 9
    const/16 v1, 0x10

    .line 10
    .line 11
    and-int/2addr v0, v1

    .line 12
    if-ne v0, v1, :cond_0

    .line 13
    .line 14
    const/4 p0, 0x1

    .line 15
    :cond_0
    return p0

    .line 16
    :cond_1
    iget-boolean p0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->a0:Z

    .line 17
    .line 18
    return p0
.end method

.method public final h()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    aget v2, v0, v1

    .line 7
    .line 8
    float-to-int v2, v2

    .line 9
    and-int/lit8 v2, v2, -0x11

    .line 10
    .line 11
    int-to-float v2, v2

    .line 12
    aput v2, v0, v1

    .line 13
    .line 14
    :cond_0
    iput-boolean v1, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->a0:Z

    .line 15
    .line 16
    return-void
.end method

.method public final i(I)Lcom/facebook/yoga/YogaNodeJNIBase;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Y:Ljava/util/ArrayList;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    check-cast p1, Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 11
    .line 12
    iput-object v1, p1, Lcom/facebook/yoga/YogaNodeJNIBase;->W:Lcom/facebook/yoga/YogaNodeJNIBase;

    .line 13
    .line 14
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 15
    .line 16
    iget-wide v2, p1, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeRemoveChildJNI(JJ)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :cond_0
    const-string p0, "Trying to remove a child of a YogaNode that does not have children"

    .line 23
    .line 24
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-object v1
.end method

.method public final j()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->arr:[F

    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->a0:Z

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    iput v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->mLayoutDirection:I

    .line 9
    .line 10
    iget-wide v0, p0, Lcom/facebook/yoga/YogaNodeJNIBase;->Z:J

    .line 11
    .line 12
    invoke-static {v0, v1}, Lcom/facebook/yoga/YogaNative;->jni_YGNodeResetJNI(J)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final measure(FIFI)J
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    const-string p1, "Measure function isn\'t defined!"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final measureMinContent(FIFI)J
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    const-string p1, "Min-content measure function isn\'t defined!"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method
