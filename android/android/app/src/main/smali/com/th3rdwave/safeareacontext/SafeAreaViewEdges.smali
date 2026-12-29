.class public final Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

.field private final left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

.field private final right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

.field private final top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;


# direct methods
.method public constructor <init>(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 23
    .line 24
    return-void
.end method

.method public static synthetic copy$default(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;ILjava/lang/Object;)Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->copy(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;)Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;)Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 14
    .line 15
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;-><init>(Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;)V

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 30
    .line 31
    if-eq v1, v3, :cond_4

    .line 32
    .line 33
    return v2

    .line 34
    :cond_4
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 35
    .line 36
    iget-object p1, p1, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 37
    .line 38
    if-eq p0, p1, :cond_5

    .line 39
    .line 40
    return v2

    .line 41
    :cond_5
    return v0
.end method

.method public final getBottom()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLeft()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRight()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTop()Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->hashCode()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    add-int/2addr v1, v0

    .line 16
    mul-int/lit8 v1, v1, 0x1f

    .line 17
    .line 18
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/2addr v0, v1

    .line 25
    mul-int/lit8 v0, v0, 0x1f

    .line 26
    .line 27
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 28
    .line 29
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    add-int/2addr p0, v0

    .line 34
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->top:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->right:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->bottom:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/SafeAreaViewEdges;->left:Lcom/th3rdwave/safeareacontext/SafeAreaViewEdgeModes;

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "SafeAreaViewEdges(top="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", right="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", bottom="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", left="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
