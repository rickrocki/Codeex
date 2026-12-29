.class public final synthetic Lfa2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/UIConstantsProviderBinding$ConstantsForViewManagerProvider;
.implements Lcom/facebook/react/uimanager/UIConstantsProviderBinding$ConstantsProvider;


# instance fields
.field public final synthetic a:Lcom/facebook/react/runtime/ReactInstance;

.field public final synthetic b:Ljava/util/HashMap;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/ReactInstance;Ljava/util/HashMap;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lfa2;->a:Lcom/facebook/react/runtime/ReactInstance;

    .line 2
    .line 3
    iput-object p2, p0, Lfa2;->b:Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getConstants()Lcom/facebook/react/bridge/NativeMap;
    .locals 1

    .line 1
    iget-object v0, p0, Lfa2;->a:Lcom/facebook/react/runtime/ReactInstance;

    .line 2
    .line 3
    iget-object p0, p0, Lfa2;->b:Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-static {v0, p0}, Lcom/facebook/react/runtime/ReactInstance;->d(Lcom/facebook/react/runtime/ReactInstance;Ljava/util/HashMap;)Lcom/facebook/react/bridge/NativeMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final getConstantsForViewManager(Ljava/lang/String;)Lcom/facebook/react/bridge/NativeMap;
    .locals 1

    .line 1
    iget-object v0, p0, Lfa2;->a:Lcom/facebook/react/runtime/ReactInstance;

    .line 2
    .line 3
    iget-object p0, p0, Lfa2;->b:Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-static {v0, p0, p1}, Lcom/facebook/react/runtime/ReactInstance;->b(Lcom/facebook/react/runtime/ReactInstance;Ljava/util/HashMap;Ljava/lang/String;)Lcom/facebook/react/bridge/NativeMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
