.class public final Lcom/facebook/react/bridge/ReadableArrayBuilder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final array:Lcom/facebook/react/bridge/WritableArray;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/WritableArray;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final add(D)V
    .locals 0

    .line 12
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    invoke-interface {p0, p1, p2}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    return-void
.end method

.method public final add(I)V
    .locals 0

    .line 10
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushInt(I)V

    return-void
.end method

.method public final add(J)V
    .locals 0

    .line 13
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    long-to-double p1, p1

    invoke-interface {p0, p1, p2}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    return-void
.end method

.method public final add(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public final add(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final add(Ljava/lang/String;)V
    .locals 0

    .line 14
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    return-void
.end method

.method public final add(Z)V
    .locals 0

    .line 11
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushBoolean(Z)V

    return-void
.end method

.method public final addArray(Lkotlin/jvm/functions/Function1;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    .line 5
    .line 6
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    new-instance v1, Lcom/facebook/react/bridge/ReadableArrayBuilder;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Lcom/facebook/react/bridge/ReadableArrayBuilder;-><init>(Lcom/facebook/react/bridge/WritableArray;)V

    .line 13
    .line 14
    .line 15
    invoke-interface {p1, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/WritableArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final addMap(Lkotlin/jvm/functions/Function1;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    .line 5
    .line 6
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    new-instance v1, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 13
    .line 14
    .line 15
    invoke-interface {p1, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final addNull()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/bridge/ReadableArrayBuilder;->array:Lcom/facebook/react/bridge/WritableArray;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/bridge/WritableArray;->pushNull()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
