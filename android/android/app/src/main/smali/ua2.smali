.class public final synthetic Lua2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnFocusChangeListener;


# instance fields
.field public final synthetic a:Lcom/facebook/react/uimanager/ThemedReactContext;

.field public final synthetic b:Lcom/facebook/react/views/textinput/ReactEditText;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/textinput/ReactEditText;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lua2;->a:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 5
    .line 6
    iput-object p2, p0, Lua2;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onFocusChange(Landroid/view/View;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lua2;->a:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 2
    .line 3
    iget-object p0, p0, Lua2;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 4
    .line 5
    invoke-static {v0, p0, p1, p2}, Lcom/facebook/react/views/textinput/ReactTextInputManager;->a(Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/textinput/ReactEditText;Landroid/view/View;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
