.class public final Lcom/facebook/react/uimanager/ShadowNodeRegistry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/ShadowNodeRegistry$Companion;,
        Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/uimanager/ShadowNodeRegistry$Companion;


# instance fields
.field private final rootTags:Landroid/util/SparseBooleanArray;

.field private final tagsToCSSNodes:Landroid/util/SparseArray;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroid/util/SparseArray<",
            "Lcom/facebook/react/uimanager/ReactShadowNode<",
            "*>;>;"
        }
    .end annotation
.end field

.field private final threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/ShadowNodeRegistry$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->Companion:Lcom/facebook/react/uimanager/ShadowNodeRegistry$Companion;

    .line 8
    .line 9
    const-string v0, "ShadowNodeRegistry"

    .line 10
    .line 11
    sget-object v1, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;->ERROR:Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;

    .line 12
    .line 13
    invoke-static {v0, v1}, Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogger;->assertLegacyArchitecture(Ljava/lang/String;Lcom/facebook/react/common/annotations/internal/LegacyArchitectureLogLevel;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/util/SparseArray;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/util/SparseArray;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 10
    .line 11
    new-instance v0, Landroid/util/SparseBooleanArray;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/util/SparseBooleanArray;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 17
    .line 18
    new-instance v0, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 19
    .line 20
    invoke-direct {v0, p0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;-><init>(Lcom/facebook/react/uimanager/ShadowNodeRegistry;)V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final addNode(Lcom/facebook/react/uimanager/ReactShadowNode;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/ReactShadowNode<",
            "*>;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 10
    .line 11
    invoke-interface {p1}, Lcom/facebook/react/uimanager/ReactShadowNode;->getReactTag()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    invoke-virtual {p0, v0, p1}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final addRootNode(Lcom/facebook/react/uimanager/ReactShadowNode;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/ReactShadowNode<",
            "*>;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Lcom/facebook/react/uimanager/ReactShadowNode;->getReactTag()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    iget-object v1, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 14
    .line 15
    invoke-virtual {v1, v0, p1}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 19
    .line 20
    const/4 p1, 0x1

    .line 21
    invoke-virtual {p0, v0, p1}, Landroid/util/SparseBooleanArray;->put(IZ)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final getNode(I)Lcom/facebook/react/uimanager/ReactShadowNode;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)",
            "Lcom/facebook/react/uimanager/ReactShadowNode<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lcom/facebook/react/uimanager/ReactShadowNode;

    .line 13
    .line 14
    return-object p0
.end method

.method public final getRootNodeCount()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/util/SparseBooleanArray;->size()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final getRootTag(I)I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/util/SparseBooleanArray;->keyAt(I)I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final isRootNode(I)Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/util/SparseBooleanArray;->get(I)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final removeNode(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Landroid/util/SparseBooleanArray;->get(I)Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 15
    .line 16
    invoke-virtual {p0, p1}, Landroid/util/SparseArray;->remove(I)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    new-instance p0, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 21
    .line 22
    const-string v0, "Trying to remove root node "

    .line 23
    .line 24
    const-string v1, " without using removeRootNode!"

    .line 25
    .line 26
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    throw p0
.end method

.method public final removeRootNode(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->threadAsserter:Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->assertNow()V

    .line 4
    .line 5
    .line 6
    const/4 v0, -0x1

    .line 7
    if-ne p1, v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Landroid/util/SparseBooleanArray;->get(I)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    iget-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->tagsToCSSNodes:Landroid/util/SparseArray;

    .line 19
    .line 20
    invoke-virtual {v0, p1}, Landroid/util/SparseArray;->remove(I)V

    .line 21
    .line 22
    .line 23
    iget-object p0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry;->rootTags:Landroid/util/SparseBooleanArray;

    .line 24
    .line 25
    invoke-virtual {p0, p1}, Landroid/util/SparseBooleanArray;->delete(I)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    new-instance p0, Lcom/facebook/react/uimanager/IllegalViewOperationException;

    .line 30
    .line 31
    const-string v0, "View with tag "

    .line 32
    .line 33
    const-string v1, " is not registered as a root view"

    .line 34
    .line 35
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/IllegalViewOperationException;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw p0
.end method
