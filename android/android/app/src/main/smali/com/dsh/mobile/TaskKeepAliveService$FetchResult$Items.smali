.class public final Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;
.super Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Items"
.end annotation


# instance fields
.field private final index:I

.field private final items:Lorg/json/JSONArray;

.field private final revision:Ljava/lang/String;


# direct methods
.method public constructor <init>(ILorg/json/JSONArray;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-direct {p0, v0}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 6
    .line 7
    .line 8
    iput p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 9
    .line 10
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 11
    .line 12
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;ILorg/json/JSONArray;Ljava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->copy(ILorg/json/JSONArray;Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Lorg/json/JSONArray;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ILorg/json/JSONArray;Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;-><init>(ILorg/json/JSONArray;Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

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
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;

    .line 12
    .line 13
    iget v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 14
    .line 15
    iget v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 23
    .line 24
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 32
    .line 33
    iget-object p1, p1, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 34
    .line 35
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    return v0
.end method

.method public final getIndex()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 2
    .line 3
    return p0
.end method

.method public final getItems()Lorg/json/JSONArray;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRevision()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 10
    .line 11
    invoke-virtual {v1}, Lorg/json/JSONArray;->hashCode()I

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
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 19
    .line 20
    if-nez p0, :cond_0

    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    :goto_0
    add-int/2addr v1, p0

    .line 29
    return v1
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->index:I

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->items:Lorg/json/JSONArray;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$FetchResult$Items;->revision:Ljava/lang/String;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "Items(index="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", items="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", revision="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v0, ")"

    .line 31
    .line 32
    invoke-static {v2, p0, v0}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0
.end method
